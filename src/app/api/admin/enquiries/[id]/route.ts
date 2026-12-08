import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/server/admin-auth";
import { getSupabaseAdmin } from "@/lib/server/supabase-admin";
import { enquiryUpdateSchema } from "@/lib/enquiry-schema";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized. Administrator sign-in required." },
      { status: 401 }
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { ok: false, error: "Supabase is not configured." },
      { status: 503 }
    );
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = enquiryUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid status or notes payload." },
        { status: 400 }
      );
    }

    const updatePayload: Record<string, string> = {};
    if (parsed.data.status !== undefined) updatePayload.status = parsed.data.status;
    if (parsed.data.notes !== undefined) updatePayload.notes = parsed.data.notes;

    if (Object.keys(updatePayload).length === 0) {
      return NextResponse.json(
        { ok: false, error: "No update fields provided." },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("enquiries")
      .update(updatePayload)
      .eq("id", id)
      .select("*")
      .single();

    if (error || !data) {
      return NextResponse.json(
        { ok: false, error: "Failed to update enquiry." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, enquiry: data });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
