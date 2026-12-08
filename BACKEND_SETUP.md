# CodeSwift Backend, Database, Email & Admin Setup Guide

CodeSwift uses **Supabase (PostgreSQL)** for enquiry storage, **Resend** for transactional email notifications, **Zod** for server-side validation, and a signed HTTP-only session cookie for the private `/admin` dashboard.

> **Security & Honesty Guarantee:**
> - Supabase service-role credentials are **server-only** and are never exposed to frontend code.
> - There is **no public GET endpoint** for enquiries. All reads and updates require an authenticated admin session.
> - If Supabase or Resend credentials are missing, the backend explicitly reports the missing configuration rather than simulating storage or email delivery.

---

## 1. Create `.env.local`

Copy `.env.example` to `.env.local` inside `codeswift/`:

```bash
cd codeswift
cp .env.example .env.local
```

Fill in each variable:

| Variable | Scope | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public | Business email displayed on the website (`hello@codeswift.tech`). |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Public | Digits only with country code (e.g. `919876543210`). |
| `NEXT_PUBLIC_CALENDLY_URL` | Public | Optional Calendly discovery call link. |
| `SUPABASE_URL` | Server-only | Your Supabase Project URL (`https://<ref>.supabase.co`). |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only | Supabase `service_role` secret key (never prefix with `NEXT_PUBLIC_`). |
| `RESEND_API_KEY` | Server-only | API key from [resend.com](https://resend.com). |
| `RESEND_FROM_EMAIL` | Server-only | Verified sender address (e.g. `CodeSwift <notifications@yourdomain.com>`). |
| `CONSULTANT_NOTIFICATION_EMAIL` | Server-only | Your inbox for `"New Project Enquiry — CodeSwift"` alerts. |
| `SEND_CLIENT_ACKNOWLEDGEMENT` | Server-only | Set to `"true"` to also send an acknowledgement email to the client. |
| `ADMIN_EMAIL` | Server-only | Administrator login email for `/admin`. |
| `ADMIN_PASSWORD` | Server-only | Strong administrator password for `/admin`. |
| `ADMIN_SESSION_SECRET` | Server-only | Random 32-byte hex secret (`openssl rand -hex 32`). |

---

## 2. Run the Supabase Database Migration

1. Open your Supabase project dashboard → **SQL Editor**.
2. Copy and execute the full contents of:
   - `codeswift/supabase/migrations/001_create_enquiries.sql`
3. This creates:
   - `public.enquiries` table with all required columns and a strict `CHECK` constraint on the 7 enquiry statuses (`New`, `Contacted`, `Meeting Scheduled`, `Proposal Sent`, `In Progress`, `Completed`, `Rejected`).
   - Indexes on `created_at`, `status`, and `service_category`.
   - `updated_at` auto-update trigger.
   - **Row-Level Security (RLS)** revoking all `anon` and `public` permissions and restricting reads/updates/deletes to authenticated admins or server-side `service_role` calls.

---

## 3. Verify End-to-End Flow

1. Start the app:
   ```bash
   cd codeswift
   npm run dev
   ```
2. Submit a test enquiry at `http://localhost:3000/contact`.
3. Confirm the row appears in Supabase `public.enquiries` and the `"New Project Enquiry — CodeSwift"` email arrives in your `CONSULTANT_NOTIFICATION_EMAIL` inbox.
4. Sign in at `http://localhost:3000/admin` using `ADMIN_EMAIL` and `ADMIN_PASSWORD` to filter, search, update statuses, and save private consultant notes.
