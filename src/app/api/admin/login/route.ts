import { NextResponse } from "next/server";
import { adminLoginSchema } from "@/lib/enquiry-schema";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  isAdminAuthConfigured,
  verifyAdminCredentials,
} from "@/lib/server/admin-auth";

const loginAttempts = new Map<string, number[]>();
const LOGIN_WINDOW_MS = 5 * 60_000; // 5 minutes
const MAX_LOGIN_ATTEMPTS = 8;

function isLoginRateLimited(ip: string): boolean {
  const now = Date.now();
  const attempts = (loginAttempts.get(ip) ?? []).filter(
    (t) => now - t < LOGIN_WINDOW_MS
  );
  if (attempts.length >= MAX_LOGIN_ATTEMPTS) {
    loginAttempts.set(ip, attempts);
    return true;
  }
  attempts.push(now);
  loginAttempts.set(ip, attempts);
  return false;
}

export async function POST(request: Request) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Admin authentication is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET in .env.local (see BACKEND_SETUP.md).",
      },
      { status: 503 }
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "local-admin";

  if (isLoginRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many sign-in attempts. Please wait 5 minutes and try again.",
      },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = adminLoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email and password." },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;
    if (!verifyAdminCredentials(email, password)) {
      return NextResponse.json(
        { ok: false, error: "Invalid administrator credentials." },
        { status: 401 }
      );
    }

    const token = createSessionToken(email);
    const response = NextResponse.json({
      ok: true,
      email: email.trim().toLowerCase(),
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });

    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to complete sign-in." },
      { status: 500 }
    );
  }
}
