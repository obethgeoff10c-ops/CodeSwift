# CodeSwift — Technology & Intelligence

**Building Smarter. Moving Faster.**  
Independent Technology Consultancy platform built with **Next.js 16 (App Router + Turbopack)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Three.js**, **Supabase (PostgreSQL + RLS)**, **Resend**, and **Zod**.

---

## Core Routes

| Route | Purpose |
| --- | --- |
| `/` | Editorial homepage with Services, Industry Solutions, Portfolio, Process, and CTA banner |
| `/services` | 5 engineering divisions & 44 custom capabilities with sticky navigation, search, and procedural 3D visuals |
| `/services/[division]/[service]` | 44 statically generated individual service pages with `Service` JSON-LD |
| `/solutions` | 6 target industries with interactive fictional-data demonstration dashboards |
| `/portfolio` | Filterable portfolio distinguishing Personal Projects, Prototypes, and Demonstrations |
| `/portfolio/[slug]` | 6 static case study pages with architecture, stack, and verified scope |
| `/about` | Independent consultancy positioning, configurable consultant profile, and 3D Business × Software × Intelligence visual |
| `/contact` | 4 client communication channels: Multi-section Project Enquiry Form, WhatsApp, Direct Email, and Calendly Booking |
| `/admin` | Protected private Admin CRM dashboard (sign-in required, HTTP-only signed session cookie) |
| `/privacy` & `/terms` | Privacy policy & Terms of service |
| `/design-system` | Interactive Brand Foundation & Design Token showcase |
| `/sitemap.xml` & `/robots.txt` | Dynamic XML sitemap and crawler rules (disallowing `/admin` and `/api/`) |

---

## Local Development

```bash
cd codeswift
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Create optimized production build |
| `npm run start` | Start production server |
| `npm run typecheck` | Run TypeScript (`tsc --noEmit`) |
| `npm run lint` | Run ESLint |
| `npm test` | Run automated 28-check production QA smoke suite (`scripts/qa-smoke-test.mjs`) |

---

## Documentation

- [DEPLOYMENT.md](./DEPLOYMENT.md) — Vercel deployment, Supabase, Resend, WhatsApp, Calendly, Admin setup, and Final Business Launch Checklist
- [BACKEND_SETUP.md](./BACKEND_SETUP.md) — Detailed backend environment & SQL migration guide
- [TESTING_REPORT.md](./TESTING_REPORT.md) — Production QA audit & test execution results
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — Brand foundation & component architecture
