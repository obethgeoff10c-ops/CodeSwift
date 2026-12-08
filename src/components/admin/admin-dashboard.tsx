"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpDown,
  Check,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  ENQUIRY_STATUSES,
  type EnquiryRecord,
  type EnquiryStatus,
} from "@/lib/enquiry-schema";
import { SERVICE_CHOICES } from "@/lib/contact-config";
import { BrandMark, GradientBackground } from "@/components";

interface SetupState {
  adminAuthConfigured: boolean;
  supabaseConfigured: boolean;
  resendConfigured: boolean;
}

interface AdminMetrics {
  total: number;
  newCount: number;
  contactedCount: number;
  pipelineCount: number;
  countsByStatus: Record<string, number>;
}

const STATUS_BADGE_STYLES: Record<EnquiryStatus, string> = {
  New: "bg-[#FFF3EB] text-[#FF6A1A] border-[#FF6A1A]/25",
  Contacted: "bg-blue-50 text-blue-700 border-blue-200",
  "Meeting Scheduled": "bg-violet-50 text-violet-700 border-violet-200",
  "Proposal Sent": "bg-amber-50 text-amber-800 border-amber-200",
  "In Progress": "bg-indigo-50 text-indigo-700 border-indigo-200",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Rejected: "bg-slate-100 text-slate-600 border-slate-200",
};

export function AdminDashboard() {
  const [checkingSession, setCheckingSession] = React.useState(true);
  const [authenticated, setAuthenticated] = React.useState(false);
  const [adminEmail, setAdminEmail] = React.useState<string | null>(null);
  const [setup, setSetup] = React.useState<SetupState | null>(null);

  // Login form state
  const [loginEmail, setLoginEmail] = React.useState("");
  const [loginPassword, setLoginPassword] = React.useState("");
  const [loginError, setLoginError] = React.useState<string | null>(null);
  const [loggingIn, setLoggingIn] = React.useState(false);

  // Enquiries state
  const [enquiries, setEnquiries] = React.useState<EnquiryRecord[]>([]);
  const [metrics, setMetrics] = React.useState<AdminMetrics | null>(null);
  const [loadingEnquiries, setLoadingEnquiries] = React.useState(false);
  const [dataError, setDataError] = React.useState<string | null>(null);

  // Filters
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("All");
  const [serviceFilter, setServiceFilter] = React.useState("All");
  const [sortOrder, setSortOrder] = React.useState<"newest" | "oldest">("newest");

  // Selected detail inspector
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [draftStatus, setDraftStatus] = React.useState<EnquiryStatus>("New");
  const [draftNotes, setDraftNotes] = React.useState("");
  const [savingUpdate, setSavingUpdate] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const loadEnquiriesFromServer = React.useCallback(async () => {
    const params = new URLSearchParams();
    if (statusFilter !== "All") params.set("status", statusFilter);
    if (serviceFilter !== "All") params.set("service", serviceFilter);
    if (search.trim()) params.set("search", search.trim());
    params.set("sort", sortOrder);

    const res = await fetch(`/api/admin/enquiries?${params.toString()}`);
    const json = await res.json();
    return { status: res.status, ok: res.ok, json };
  }, [statusFilter, serviceFilter, search, sortOrder]);

  const applyEnquiriesResponse = React.useCallback(
    (result: { status: number; ok: boolean; json: { ok?: boolean; error?: string; enquiries?: EnquiryRecord[]; metrics?: AdminMetrics } }) => {
      if (result.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!result.ok || !result.json.ok) {
        setDataError(result.json.error || "Unable to load enquiries.");
        return;
      }
      const list = result.json.enquiries ?? [];
      setEnquiries(list);
      setMetrics(result.json.metrics ?? null);
      if (list.length > 0) {
        const current = list.find((e) => e.id === selectedId) ?? list[0];
        setDraftStatus(current.status);
        setDraftNotes(current.notes ?? "");
      }
    },
    [selectedId]
  );

  const fetchEnquiries = React.useCallback(async () => {
    setLoadingEnquiries(true);
    setDataError(null);
    try {
      const result = await loadEnquiriesFromServer();
      applyEnquiriesResponse(result);
    } catch {
      setDataError("Network error while loading enquiries.");
    } finally {
      setLoadingEnquiries(false);
    }
  }, [loadEnquiriesFromServer, applyEnquiriesResponse]);

  React.useEffect(() => {
    let active = true;
    fetch("/api/admin/session")
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        setAuthenticated(Boolean(data.authenticated));
        setAdminEmail(data.email ?? null);
        setSetup(data.setup ?? null);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setCheckingSession(false);
      });
    return () => {
      active = false;
    };
  }, []);

  React.useEffect(() => {
    if (!authenticated) return;
    let cancelled = false;
    loadEnquiriesFromServer()
      .then((result) => {
        if (!cancelled) applyEnquiriesResponse(result);
      })
      .catch(() => {
        if (!cancelled) setDataError("Network error while loading enquiries.");
      });
    return () => {
      cancelled = true;
    };
  }, [authenticated, loadEnquiriesFromServer, applyEnquiriesResponse]);

  const selectedEnquiry =
    enquiries.find((e) => e.id === selectedId) ?? enquiries[0] ?? null;

  const handleSelectEnquiry = (enq: EnquiryRecord) => {
    setSelectedId(enq.id);
    setDraftStatus(enq.status);
    setDraftNotes(enq.notes ?? "");
    setSavedNotice(false);
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setLoginError(data.error || "Sign-in failed.");
        return;
      }
      setAuthenticated(true);
      setAdminEmail(data.email);
      setLoginPassword("");
    } catch {
      setLoginError("Network error during sign-in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setAdminEmail(null);
    setEnquiries([]);
    setMetrics(null);
  };

  const handleSaveChanges = async () => {
    if (!selectedEnquiry) return;
    setSavingUpdate(true);
    setSavedNotice(false);
    try {
      const res = await fetch(`/api/admin/enquiries/${selectedEnquiry.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: draftStatus, notes: draftNotes }),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setSavedNotice(true);
        await fetchEnquiries();
        window.setTimeout(() => setSavedNotice(false), 2000);
      } else {
        setDataError(json.error || "Could not save changes.");
      }
    } catch {
      setDataError("Network error while saving changes.");
    } finally {
      setSavingUpdate(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="relative flex min-h-screen items-center justify-center">
        <GradientBackground />
        <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/85 px-5 py-3 text-xs font-semibold text-[#111318] shadow-sm">
          <Loader2 className="h-4 w-4 animate-spin text-[#FF6A1A]" />
          Verifying administrator session…
        </div>
      </div>
    );
  }

  // SIGN-IN SCREEN
  if (!authenticated) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center px-5 py-16">
        <GradientBackground />
        <div className="w-full max-w-md rounded-[2rem] border border-black/[0.08] bg-white/90 p-7 sm:p-9 backdrop-blur-xl shadow-[0_28px_70px_-28px_rgba(17,19,24,0.2)]">
          <div className="flex items-center justify-between">
            <BrandMark size="sm" showWordmark showDescriptor={false} />
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3EB] px-2.5 py-1 font-mono text-[0.625rem] font-semibold uppercase tracking-wider text-[#FF6A1A]">
              <Lock className="h-3 w-3" />
              Private Admin
            </span>
          </div>

          <h1 className="mt-6 font-display text-2xl font-bold text-[#111318]">
            Administrator Sign In
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
            Protected workspace for managing CodeSwift client enquiries,
            pipeline statuses, and consultant notes.
          </p>

          {setup && !setup.adminAuthConfigured && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
              <strong>Setup required:</strong> Set{" "}
              <code className="font-mono">ADMIN_EMAIL</code>,{" "}
              <code className="font-mono">ADMIN_PASSWORD</code>, and{" "}
              <code className="font-mono">ADMIN_SESSION_SECRET</code> in{" "}
              <code className="font-mono">.env.local</code> (see{" "}
              <code className="font-mono">BACKEND_SETUP.md</code>).
            </div>
          )}

          {loginError && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-semibold text-[#111318]"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@codeswift.tech"
                className="w-full rounded-xl border border-black/10 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#111318] focus:border-[#FF6A1A] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold text-[#111318]"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-black/10 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#111318] focus:border-[#FF6A1A] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111318] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF6A1A] disabled:opacity-60 cursor-pointer"
            >
              {loggingIn ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing In…
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Sign In to Admin
                </>
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between border-t border-black/[0.06] pt-4 text-xs text-[#6B7280]">
            <Link href="/" className="hover:text-[#FF6A1A]">
              ← Back to Website
            </Link>
            <span className="font-mono text-[0.6875rem]">
              Supabase: {setup?.supabaseConfigured ? "Ready" : "Pending"} · Resend:{" "}
              {setup?.resendConfigured ? "Ready" : "Pending"}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // AUTHENTICATED ADMIN WORKSPACE
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <GradientBackground />

      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 border-b border-black/[0.08] bg-white/85 backdrop-blur-2xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <Link href="/">
              <BrandMark size="sm" showWordmark showDescriptor={false} />
            </Link>
            <span className="rounded-full bg-[#FFF3EB] px-2.5 py-0.5 font-mono text-[0.625rem] font-semibold uppercase tracking-wider text-[#FF6A1A]">
              Admin CRM
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline font-mono text-xs text-[#6B7280]">
              {adminEmail}
            </span>
            <button
              type="button"
              onClick={fetchEnquiries}
              aria-label="Refresh enquiries"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#111318] hover:border-[#FF6A1A] cursor-pointer"
            >
              <RefreshCw
                className={`h-4 w-4 ${loadingEnquiries ? "animate-spin text-[#FF6A1A]" : ""}`}
              />
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#111318] px-4 py-2 text-xs font-semibold text-white hover:bg-[#FF6A1A] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 space-y-6">
        {dataError && (
          <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{dataError}</span>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Total Enquiries", value: metrics?.total ?? 0, accent: false },
            { label: "New Enquiries", value: metrics?.newCount ?? 0, accent: true },
            { label: "Contacted Clients", value: metrics?.contactedCount ?? 0, accent: false },
            { label: "Active Pipeline", value: metrics?.pipelineCount ?? 0, accent: true },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-black/[0.08] bg-white/90 p-5 shadow-sm"
            >
              <p className="font-mono text-[0.6875rem] uppercase tracking-wider text-[#6B7280]">
                {kpi.label}
              </p>
              <p
                className={`mt-2 font-display text-3xl font-bold ${
                  kpi.accent ? "text-[#FF6A1A]" : "text-[#111318]"
                }`}
              >
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        {/* Project Pipeline Status Bar */}
        <div className="rounded-2xl border border-black/[0.08] bg-white/90 p-5 shadow-sm">
          <p className="font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-[#6B7280]">
            Project Pipeline Breakdown
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {ENQUIRY_STATUSES.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(statusFilter === st ? "All" : st)}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  statusFilter === st
                    ? "border-[#111318] bg-[#111318] text-white"
                    : STATUS_BADGE_STYLES[st]
                }`}
              >
                <span>{st}</span>
                <span className="font-mono text-[0.6875rem] opacity-80">
                  {metrics?.countsByStatus[st] ?? 0}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col gap-3 rounded-2xl border border-black/[0.08] bg-white/90 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search client name, business, email, or description…"
              className="w-full rounded-xl border border-black/10 bg-[#FAF8F5] py-2 pl-10 pr-4 text-xs text-[#111318] focus:border-[#FF6A1A] focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
            className="rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2 text-xs font-medium text-[#111318]"
          >
            <option value="All">All Statuses</option>
            {ENQUIRY_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            aria-label="Filter by service"
            className="rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2 text-xs font-medium text-[#111318]"
          >
            <option value="All">All Services</option>
            {SERVICE_CHOICES.map((svc) => (
              <option key={svc} value={svc}>
                {svc}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() =>
              setSortOrder((s) => (s === "newest" ? "oldest" : "newest"))
            }
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-black/10 bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#111318] hover:border-[#FF6A1A] cursor-pointer"
          >
            <ArrowUpDown className="h-3.5 w-3.5 text-[#FF6A1A]" />
            {sortOrder === "newest" ? "Newest First" : "Oldest First"}
          </button>
        </div>

        {/* Master-Detail Enquiries Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Enquiries List */}
          <div className="lg:col-span-5 space-y-2.5">
            {enquiries.length === 0 ? (
              <div className="rounded-2xl border border-black/[0.08] bg-white/85 p-8 text-center text-xs text-[#6B7280]">
                {loadingEnquiries
                  ? "Loading enquiries…"
                  : "No enquiries match your current filters."}
              </div>
            ) : (
              enquiries.map((enq) => {
                const active = selectedEnquiry?.id === enq.id;
                return (
                  <button
                    key={enq.id}
                    type="button"
                    onClick={() => handleSelectEnquiry(enq)}
                    className={`w-full rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#FF6A1A] bg-white shadow-[0_14px_35px_-18px_rgba(255,106,26,0.3)]"
                        : "border-black/[0.07] bg-white/80 hover:border-black/20"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-sm font-bold text-[#111318]">
                          {enq.full_name}
                        </p>
                        <p className="text-xs text-[#6B7280]">
                          {enq.business_name} · {enq.service_category}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[0.625rem] font-semibold ${STATUS_BADGE_STYLES[enq.status]}`}
                      >
                        {enq.status}
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between font-mono text-[0.625rem] text-[#6B7280]">
                      <span>{enq.budget}</span>
                      <span>
                        {new Date(enq.created_at).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Enquiry Detail & Management Panel */}
          <div className="lg:col-span-7">
            {selectedEnquiry ? (
              <div className="rounded-[1.5rem] border border-black/[0.08] bg-white/95 p-6 shadow-sm space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/[0.07] pb-4">
                  <div>
                    <p className="font-mono text-[0.6875rem] uppercase tracking-wider text-[#FF6A1A]">
                      {selectedEnquiry.service_category} · {selectedEnquiry.industry}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-[#111318]">
                      {selectedEnquiry.full_name}
                    </h2>
                    <p className="text-sm text-[#4B5563]">
                      {selectedEnquiry.business_name}
                      {selectedEnquiry.country ? ` · ${selectedEnquiry.country}` : ""}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <a
                      href={`mailto:${selectedEnquiry.email}?subject=${encodeURIComponent(`Re: ${selectedEnquiry.service_category} Enquiry — CodeSwift`)}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#FAF8F5] px-3.5 py-1.5 text-xs font-semibold text-[#111318] hover:border-[#FF6A1A]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#FF6A1A]" />
                      Email
                    </a>
                    <a
                      href={`tel:${selectedEnquiry.phone}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#FAF8F5] px-3.5 py-1.5 text-xs font-semibold text-[#111318] hover:border-[#FF6A1A]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#FF6A1A]" />
                      {selectedEnquiry.phone}
                    </a>
                  </div>
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 text-xs">
                  <div className="rounded-xl bg-[#FAF8F5] p-3">
                    <p className="font-mono text-[0.625rem] uppercase text-[#6B7280]">
                      Budget
                    </p>
                    <p className="mt-1 font-semibold text-[#111318]">
                      {selectedEnquiry.budget}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#FAF8F5] p-3">
                    <p className="font-mono text-[0.625rem] uppercase text-[#6B7280]">
                      Timeline
                    </p>
                    <p className="mt-1 font-semibold text-[#111318]">
                      {selectedEnquiry.project_timeline}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#FAF8F5] p-3">
                    <p className="font-mono text-[0.625rem] uppercase text-[#6B7280]">
                      Submitted
                    </p>
                    <p className="mt-1 font-semibold text-[#111318]">
                      {new Date(selectedEnquiry.created_at).toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                  </div>
                </div>

                {/* Project Description & Challenge */}
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#111318]">
                      Project Description
                    </p>
                    <p className="mt-1.5 whitespace-pre-wrap rounded-xl bg-[#FAF8F5] p-3.5 text-xs leading-relaxed text-[#4B5563]">
                      {selectedEnquiry.project_description}
                    </p>
                  </div>
                  {selectedEnquiry.current_challenge && (
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#111318]">
                        Current Business Challenge
                      </p>
                      <p className="mt-1.5 whitespace-pre-wrap rounded-xl bg-[#FAF8F5] p-3.5 text-xs leading-relaxed text-[#4B5563]">
                        {selectedEnquiry.current_challenge}
                      </p>
                    </div>
                  )}
                </div>

                {/* Status Management & Consultant Notes */}
                <div className="space-y-4 border-t border-black/[0.07] pt-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="admin-status"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111318]"
                      >
                        Pipeline Status
                      </label>
                      <select
                        id="admin-status"
                        value={draftStatus}
                        onChange={(e) =>
                          setDraftStatus(e.target.value as EnquiryStatus)
                        }
                        className="w-full rounded-xl border border-black/12 bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-semibold text-[#111318] focus:border-[#FF6A1A] focus:outline-none"
                      >
                        {ENQUIRY_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="admin-notes"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111318]"
                    >
                      Private Consultant Notes
                    </label>
                    <textarea
                      id="admin-notes"
                      rows={4}
                      value={draftNotes}
                      onChange={(e) => setDraftNotes(e.target.value)}
                      placeholder="Call notes, proposal links, scope decisions, follow-up dates…"
                      className="w-full rounded-xl border border-black/12 bg-[#FAF8F5] p-3.5 text-xs leading-relaxed text-[#111318] focus:border-[#FF6A1A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    {savedNotice ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <Check className="h-4 w-4" />
                        Saved to Supabase
                      </span>
                    ) : (
                      <span className="font-mono text-[0.6875rem] text-[#9CA3AF]">
                        ID: {selectedEnquiry.id}
                      </span>
                    )}

                    <button
                      type="button"
                      disabled={savingUpdate}
                      onClick={handleSaveChanges}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF6A1A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#E85507] disabled:opacity-60 cursor-pointer"
                    >
                      {savingUpdate ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Save className="h-3.5 w-3.5" />
                      )}
                      Save Status &amp; Notes
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-[1.5rem] border border-black/[0.08] bg-white/85 p-10 text-center text-sm text-[#6B7280]">
                Select an enquiry on the left to inspect details, update status,
                or add private notes.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
