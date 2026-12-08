import { spawn } from "node:child_process";
import assert from "node:assert/strict";

const PORT = 3456;
const BASE = `http://127.0.0.1:${PORT}`;

async function waitForServer(timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE}/`);
      if (res.ok) return;
    } catch {
      // keep polling
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error("Timed out waiting for Next.js production server");
}

async function runTests() {
  const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    cwd: process.cwd(),
    stdio: ["ignore", "pipe", "pipe"],
  });

  let passed = 0;
  const check = async (name, fn) => {
    try {
      await fn();
      console.log(`  PASS  ${name}`);
      passed += 1;
    } catch (err) {
      console.error(`  FAIL  ${name}:`, err instanceof Error ? err.message : err);
      throw err;
    }
  };

  try {
    await waitForServer();
    console.log(`\nRunning CodeSwift Production QA Suite against ${BASE}\n`);

    // 1. Core pages + SEO + Security Headers
    const pages = [
      { path: "/", mustContain: "We engineer the" },
      { path: "/services", mustContain: "custom-engineered" },
      { path: "/solutions", mustContain: "Fictional Demo Data" },
      { path: "/portfolio", mustContain: "Reno AI" },
      { path: "/about", mustContain: "Independent thinking." },
      { path: "/contact", mustContain: "Project Enquiry Form" },
      { path: "/admin", mustContain: "Admin" },
      { path: "/privacy", mustContain: "Privacy Policy" },
      { path: "/terms", mustContain: "Terms of Service" },
      { path: "/design-system", mustContain: "Design Token System" },
    ];

    for (const p of pages) {
      await check(`GET ${p.path} -> 200 + content + security headers`, async () => {
        const res = await fetch(`${BASE}${p.path}`);
        assert.equal(res.status, 200, `Expected 200 for ${p.path}, got ${res.status}`);
        assert.equal(res.headers.get("x-content-type-options"), "nosniff");
        assert.equal(res.headers.get("x-frame-options"), "DENY");
        const html = await res.text();
        assert.ok(
          html.toLowerCase().includes(p.mustContain.toLowerCase()),
          `Expected "${p.mustContain}" in ${p.path}`
        );
      });
    }

    // 2. Sample service pages across all 5 divisions
    const serviceSamples = [
      "/services/ai-automation/ai-customer-support-agents",
      "/services/website-application-development/business-websites",
      "/services/machine-learning-data-science/predictive-analytics",
      "/services/finance-billing-systems/gst-billing-software",
      "/services/clinic-business-management/patient-registration",
    ];
    for (const sp of serviceSamples) {
      await check(`GET ${sp} -> 200 + JSON-LD Service`, async () => {
        const res = await fetch(`${BASE}${sp}`);
        assert.equal(res.status, 200);
        const html = await res.text();
        assert.ok(html.includes('"@type":"Service"'));
      });
    }

    // 3. All 6 portfolio case studies
    const portfolioSlugs = [
      "reno-ai",
      "voidwatch",
      "clinic-management-system",
      "smart-billing-system",
      "ai-voice-assistant",
      "business-website-development",
    ];
    for (const slug of portfolioSlugs) {
      await check(`GET /portfolio/${slug} -> 200`, async () => {
        const res = await fetch(`${BASE}/portfolio/${slug}`);
        assert.equal(res.status, 200);
      });
    }

    // 4. SEO robots.txt and sitemap.xml
    await check("GET /robots.txt disallows /admin and /api/", async () => {
      const res = await fetch(`${BASE}/robots.txt`);
      assert.equal(res.status, 200);
      const txt = await res.text();
      assert.ok(txt.includes("Disallow: /admin"));
      assert.ok(txt.includes("Disallow: /api/"));
    });

    await check("GET /sitemap.xml lists core, service, and portfolio routes", async () => {
      const res = await fetch(`${BASE}/sitemap.xml`);
      assert.equal(res.status, 200);
      const xml = await res.text();
      assert.ok(xml.includes("/services/ai-automation/whatsapp-automation"));
      assert.ok(xml.includes("/portfolio/voidwatch"));
      assert.ok(!xml.includes("/admin<"), "Sitemap must not include /admin");
    });

    // 5. Security: Admin API must reject unauthenticated requests
    await check("GET /api/admin/enquiries without auth -> 401", async () => {
      const res = await fetch(`${BASE}/api/admin/enquiries`);
      assert.equal(res.status, 401);
      assert.ok(res.headers.get("cache-control")?.includes("no-store"));
    });

    await check("GET /api/admin/session returns unauthenticated state", async () => {
      const res = await fetch(`${BASE}/api/admin/session`);
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.equal(json.authenticated, false);
      assert.ok(typeof json.setup === "object");
    });

    // 6. Enquiry API validation & honest unconfigured handling
    await check("POST /api/enquiry with invalid data -> 400 + Zod fieldErrors", async () => {
      const res = await fetch(`${BASE}/api/enquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: "A",
          email: "not-an-email",
          phone: "123",
          privacyConsent: false,
          formLoadedAt: Date.now() - 5000,
        }),
      });
      assert.equal(res.status, 400);
      const json = await res.json();
      assert.equal(json.ok, false);
      assert.ok(json.fieldErrors?.email);
    });

    await check("POST /api/enquiry with honeypot -> filtered", async () => {
      const res = await fetch(`${BASE}/api/enquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ honeypot: "bot-spam-value" }),
      });
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.equal(json.referenceId, "CS-FILTERED");
    });

    await check("POST /api/enquiry valid payload without Supabase creds -> 503 (never simulated)", async () => {
      const res = await fetch(`${BASE}/api/enquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: "Test Visitor",
          email: "visitor@example.com",
          phone: "+91 98765 43210",
          country: "India",
          businessName: "Example Clinic",
          industry: "Healthcare & Clinics",
          serviceCategory: "Clinic management",
          projectDescription: "Need a custom appointment and billing workflow for our clinic.",
          currentChallenge: "Manual registers cause long waiting times.",
          timeline: "Standard (1–2 months)",
          budget: "₹15,000–₹30,000",
          privacyConsent: true,
          formLoadedAt: Date.now() - 5000,
        }),
      });
      // Expect 503 when SUPABASE_URL is unset, or 201 if configured in local env
      assert.ok(
        res.status === 503 || res.status === 201,
        `Expected 503 (unconfigured) or 201 (configured), got ${res.status}`
      );
    });

    console.log(`\nAll ${passed} production QA checks passed.\n`);
  } finally {
    server.kill("SIGTERM");
  }
}

runTests().catch((err) => {
  console.error("\nQA Suite failed:", err);
  process.exit(1);
});
