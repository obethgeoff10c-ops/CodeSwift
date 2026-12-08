import { NextResponse } from "next/server";
import { enquirySubmitSchema } from "@/lib/enquiry-schema";
import { getSupabaseAdmin } from "@/lib/server/supabase-admin";
import { sendEnquiryEmails } from "@/lib/server/resend-mailer";

const recentSubmissions = new Map<string, number[]>();
const RATE_WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (recentSubmissions.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= MAX_PER_WINDOW) {
    recentSubmissions.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  recentSubmissions.set(ip, timestamps);
  return false;
}

/**
 * POST /api/enquiry
 * Public submission endpoint ONLY. Never exposes GET for enquiries.
 * Validates with Zod, checks spam protection, saves to Supabase, and notifies via Resend.
 */
export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local-client";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many submissions in a short period. Please wait a minute and try again.",
        },
        { status: 429 }
      );
    }

    const rawBody = await request.json();

    // 1. Honeypot check
    if (
      typeof rawBody?.honeypot === "string" &&
      rawBody.honeypot.trim().length > 0
    ) {
      return NextResponse.json({ ok: true, referenceId: "CS-FILTERED" });
    }

    // 2. Minimum form-fill duration spam check
    if (
      typeof rawBody?.formLoadedAt === "number" &&
      Date.now() - rawBody.formLoadedAt < 1200
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: "Submission rejected by spam protection. Please try again.",
        },
        { status: 400 }
      );
    }

    // 3. Server-side Zod validation
    const parsed = enquirySubmitSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields below.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // 4. Verify Supabase persistence is configured (never simulate storage)
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json(
        {
          ok: false,
          code: "DATABASE_NOT_CONFIGURED",
          error:
            "Enquiry database storage is not configured yet. Please set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local (see BACKEND_SETUP.md), or contact us directly via Email or WhatsApp.",
        },
        { status: 503 }
      );
    }

    const data = parsed.data;
    const { data: inserted, error: dbError } = await supabase
      .from("enquiries")
      .insert({
        full_name: data.fullName,
        business_name: data.businessName,
        email: data.email,
        phone: data.phone,
        whatsapp: data.whatsapp || null,
        country: data.country,
        industry: data.industry,
        website: data.website || null,
        service_category: data.serviceCategory,
        budget: data.budget,
        project_timeline: data.timeline,
        project_description: data.projectDescription,
        current_challenge: data.currentChallenge,
        desired_features: data.desiredFeatures || null,
        status: "New",
      })
      .select("id, created_at")
      .single();

    if (dbError || !inserted) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not save your enquiry to the database. Please verify the Supabase enquiries migration has been applied or contact us directly.",
        },
        { status: 500 }
      );
    }

    // 5. Send Resend email notifications (honestly reports whether sent)
    const emailResult = await sendEnquiryEmails({
      id: inserted.id,
      fullName: data.fullName,
      businessName: data.businessName,
      email: data.email,
      phone: data.phone,
      serviceCategory: data.serviceCategory,
      budget: data.budget,
      projectTimeline: data.timeline,
      projectDescription: data.projectDescription,
      submittedAt: inserted.created_at,
    });

    const referenceId = `CS-${inserted.id.slice(0, 8).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        id: inserted.id,
        referenceId,
        createdAt: inserted.created_at,
        emailNotification: emailResult,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to process your enquiry right now. Please try again or reach out via Email or WhatsApp.",
      },
      { status: 500 }
    );
  }
}
