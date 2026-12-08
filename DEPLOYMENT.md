# CodeSwift — Deployment & Business Launch Guide

> **Note:** Live deployment has **not** been executed automatically because it requires your real domain, Supabase project, Resend API key, WhatsApp number, and Vercel account. Follow the steps below to go live cleanly.

---

## 1. Supabase Setup Guide

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run the full migration file:
   - `supabase/migrations/001_create_enquiries.sql`
3. Verify that **Row-Level Security (RLS)** is enabled on `public.enquiries` and that `anon`/`public` privileges are revoked.
4. From **Project Settings → API**, copy:
   - `SUPABASE_URL` (Project URL)
   - `SUPABASE_SERVICE_ROLE_KEY` (Secret `service_role` key — **server-only**, never prefix with `NEXT_PUBLIC_`).

---

## 2. Resend Email Setup Guide

1. Create an account at [resend.com](https://resend.com) and verify your sending domain (e.g., `codeswift.tech`).
2. Create an API key and set:
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL` (e.g. `CodeSwift <notifications@codeswift.tech>`)
   - `CONSULTANT_NOTIFICATION_EMAIL` (your inbox for `"New Project Enquiry — CodeSwift"` alerts)
   - `SEND_CLIENT_ACKNOWLEDGEMENT=true` (optional automatic acknowledgement email to clients)

---

## 3. WhatsApp & Calendly Configuration Guide

- **WhatsApp:** Set `NEXT_PUBLIC_WHATSAPP_NUMBER` using digits only with country code (no `+` or spaces, e.g. `919876543210`). The global floating WhatsApp button and Contact page will automatically open WhatsApp with a service-aware greeting for the client to send manually.
- **Email:** Set `NEXT_PUBLIC_CONTACT_EMAIL` (default: `hello@codeswift.tech`).
- **Calendly:** Set `NEXT_PUBLIC_CALENDLY_URL` to your booking link (e.g. `https://calendly.com/your-handle/30min`). If left blank, the site automatically presents the Project Enquiry Form alternative.

---

## 4. Private Admin Dashboard Setup Guide (`/admin`)

1. Generate a strong 32-byte session secret:
   ```bash
   openssl rand -hex 32
   ```
2. Set these server-only environment variables:
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD` (use a strong unique password)
   - `ADMIN_SESSION_SECRET`
3. Visit `/admin` and sign in to view KPIs, pipeline stages, search/filter enquiries, update statuses, and save private consultant notes.

---

## 5. Vercel Deployment Guide

1. Push the repository to **GitHub**.
2. In [vercel.com](https://vercel.com), click **Add New → Project** and import your GitHub repo.
3. Set **Root Directory** to `codeswift`.
4. Add all environment variables from `.env.example` under **Project Settings → Environment Variables** (Production & Preview), including `NEXT_PUBLIC_SITE_URL=https://yourdomain.com`.
5. Click **Deploy**.
6. Attach your custom domain under **Project Settings → Domains** and configure DNS records.

---

## 6. Final Business Launch Configuration Checklist

- [ ] **GitHub Repository:** Code pushed to private/public GitHub repo with `.env.local` gitignored
- [ ] **Vercel Project:** Connected to GitHub with Root Directory set to `codeswift`
- [ ] **Domain:** Custom domain connected in Vercel with HTTPS active and `NEXT_PUBLIC_SITE_URL` set
- [ ] **Business Email:** Official inbox active and set in `NEXT_PUBLIC_CONTACT_EMAIL` and `CONSULTANT_NOTIFICATION_EMAIL`
- [ ] **WhatsApp Number:** Real business WhatsApp number configured in `NEXT_PUBLIC_WHATSAPP_NUMBER`
- [ ] **Supabase Project:** Migration `001_create_enquiries.sql` applied; `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` set in Vercel
- [ ] **Resend API Key:** Domain verified; `RESEND_API_KEY` and `RESEND_FROM_EMAIL` set in Vercel
- [ ] **Calendly URL:** Optional booking link set in `NEXT_PUBLIC_CALENDLY_URL`
- [ ] **Admin Credentials:** `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` set in Vercel
- [ ] **Consultant Profile:** Verified personal name, photo, bio, education, and certifications updated in `src/lib/consultant-profile.ts`
- [ ] **End-to-End Smoke Test:** Submit one real enquiry on `/contact`, confirm Supabase row, Resend email delivery, and `/admin` login/status update
