import { NextResponse } from "next/server";
import {
  getAuthenticatedAdmin,
  isAdminAuthConfigured,
} from "@/lib/server/admin-auth";
import { isSupabaseConfigured } from "@/lib/server/supabase-admin";
import { isResendConfigured } from "@/lib/server/resend-mailer";

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  return NextResponse.json({
    authenticated: Boolean(admin),
    email: admin?.email ?? null,
    setup: {
      adminAuthConfigured: isAdminAuthConfigured(),
      supabaseConfigured: isSupabaseConfigured(),
      resendConfigured: isResendConfigured(),
    },
  });
}
