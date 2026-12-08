import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/server/admin-auth";
import { getSupabaseAdmin } from "@/lib/server/supabase-admin";
import { ENQUIRY_STATUSES, type EnquiryRecord } from "@/lib/enquiry-schema";

export async function GET(request: Request) {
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
      {
        ok: false,
        code: "DATABASE_NOT_CONFIGURED",
        error:
          "Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local.",
      },
      { status: 503 }
    );
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status")?.trim() || "";
  const service = searchParams.get("service")?.trim() || "";
  const search = searchParams.get("search")?.trim() || "";
  const sort = searchParams.get("sort") === "oldest" ? "oldest" : "newest";

  let query = supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: sort === "oldest" });

  if (status && status !== "All") {
    query = query.eq("status", status);
  }
  if (service && service !== "All") {
    query = query.eq("service_category", service);
  }
  if (search) {
    const safe = search.replace(/[%_,]/g, "");
    query = query.or(
      `full_name.ilike.%${safe}%,business_name.ilike.%${safe}%,email.ilike.%${safe}%,project_description.ilike.%${safe}%`
    );
  }

  const [{ data: enquiries, error }, { data: allStatuses }] = await Promise.all([
    query,
    supabase.from("enquiries").select("status"),
  ]);

  if (error) {
    return NextResponse.json(
      { ok: false, error: "Failed to load enquiries from Supabase." },
      { status: 500 }
    );
  }

  const countsByStatus: Record<string, number> = {};
  for (const s of ENQUIRY_STATUSES) countsByStatus[s] = 0;
  for (const row of allStatuses ?? []) {
    const st = row.status as string;
    if (st in countsByStatus) countsByStatus[st] += 1;
  }

  const total = (allStatuses ?? []).length;

  return NextResponse.json({
    ok: true,
    enquiries: (enquiries ?? []) as EnquiryRecord[],
    metrics: {
      total,
      newCount: countsByStatus["New"] ?? 0,
      contactedCount: countsByStatus["Contacted"] ?? 0,
      pipelineCount:
        (countsByStatus["Meeting Scheduled"] ?? 0) +
        (countsByStatus["Proposal Sent"] ?? 0) +
        (countsByStatus["In Progress"] ?? 0),
      countsByStatus,
    },
  });
}
