import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Inbox,
  PhoneCall,
  RotateCcw,
  Sparkles,
  TriangleAlert,
  Users,
  XCircle,
} from "lucide-react";
import {
  ENQUIRY_STATUSES,
  STATUS_BADGE_STYLES,
  STATUS_DOT_STYLES,
  formatEnquiryDate,
  formatReferenceId,
  serviceLabel,
  type Enquiry,
  type EnquiryStatus,
} from "@/lib/enquiries";
import { requireAdminPage } from "@/lib/supabase/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Overview",
};

type RecentEnquiry = Pick<
  Enquiry,
  "id" | "reference_id" | "full_name" | "email" | "service" | "status" | "created_at"
>;

const STATUS_ICON_STYLES: Record<EnquiryStatus, string> = {
  New: "border-[#c9f53b]/20 bg-[#c9f53b]/10 text-[#d8fa6a]",
  Contacted: "border-sky-400/20 bg-sky-400/10 text-sky-300",
  "In Progress": "border-amber-400/20 bg-amber-400/10 text-amber-300",
  Completed: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
  Rejected: "border-rose-400/20 bg-rose-400/10 text-rose-300",
};

function DashboardError({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-start gap-4 rounded-2xl border border-rose-400/25 bg-rose-400/[0.06] p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-400/15 text-rose-300">
          <TriangleAlert className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-display text-lg font-semibold text-[#f4f6ee]">Could not load dashboard data</h2>
          <p className="mt-0.5 text-sm text-[#c7d0bd]">{message}</p>
        </div>
      </div>
      <Link
        href="/admin"
        className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-[#f4f6ee] transition-colors hover:bg-white/[0.05]"
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        Try again
      </Link>
    </div>
  );
}

export default async function AdminOverviewPage() {
  await requireAdminPage();

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return <DashboardError message="Supabase environment variables are not configured on the server." />;
  }

  const [totalRes, newRes, contactedRes, completedRes, inProgressRes, rejectedRes, recentRes] = await Promise.all([
    supabase.from("enquiries").select("id", { count: "exact", head: true }),
    supabase.from("enquiries").select("id", { count: "exact", head: true }).eq("status", "New"),
    supabase.from("enquiries").select("id", { count: "exact", head: true }).eq("status", "Contacted"),
    supabase.from("enquiries").select("id", { count: "exact", head: true }).eq("status", "Completed"),
    supabase.from("enquiries").select("id", { count: "exact", head: true }).eq("status", "In Progress"),
    supabase.from("enquiries").select("id", { count: "exact", head: true }).eq("status", "Rejected"),
    supabase
      .from("enquiries")
      .select("id, reference_id, full_name, email, service, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const queryError =
    totalRes.error ||
    newRes.error ||
    contactedRes.error ||
    completedRes.error ||
    inProgressRes.error ||
    rejectedRes.error ||
    recentRes.error;

  if (queryError) {
    return <DashboardError message="The enquiry database returned an error. Check your connection and permissions, then try again." />;
  }

  const total = totalRes.count ?? 0;
  const counts: Record<EnquiryStatus, number> = {
    New: newRes.count ?? 0,
    Contacted: contactedRes.count ?? 0,
    "In Progress": inProgressRes.count ?? 0,
    Completed: completedRes.count ?? 0,
    Rejected: rejectedRes.count ?? 0,
  };
  const recent = (recentRes.data ?? []) as RecentEnquiry[];

  const statCards = [
    {
      label: "Total Enquiries",
      value: total,
      hint: "All time",
      href: "/admin/enquiries",
      icon: Inbox,
      iconStyle: "border-white/10 bg-white/[0.05] text-[#e6ecdf]",
    },
    {
      label: "New Enquiries",
      value: counts.New,
      hint: "Awaiting first response",
      href: "/admin/enquiries?status=New",
      icon: Sparkles,
      iconStyle: STATUS_ICON_STYLES.New,
    },
    {
      label: "Contacted Enquiries",
      value: counts.Contacted,
      hint: "Follow-up started",
      href: "/admin/enquiries?status=Contacted",
      icon: PhoneCall,
      iconStyle: STATUS_ICON_STYLES.Contacted,
    },
    {
      label: "Completed Enquiries",
      value: counts.Completed,
      hint: "Projects delivered",
      href: "/admin/enquiries?status=Completed",
      icon: CheckCircle2,
      iconStyle: STATUS_ICON_STYLES.Completed,
    },
  ];

  return (
    <div className="flex flex-col gap-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c9f53b]">Overview</p>
          <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#f4f6ee] sm:text-4xl">
            Dashboard
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9aa392]">
            Track incoming project enquiries, monitor follow-ups and keep every client conversation moving.
          </p>
        </div>
        <Link
          href="/admin/enquiries"
          className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-[#c9f53b] px-4 py-2.5 text-sm font-semibold text-[#0a0d05] transition-colors hover:bg-[#b9e928]"
        >
          Manage enquiries
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </header>

      <section aria-label="Enquiry statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-2xl border border-white/[0.07] bg-[#0b0f09] p-5 transition-colors hover:border-[#c9f53b]/25 hover:bg-[#0d120b]"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8f9a85]">
                  {card.label}
                </p>
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl border ${card.iconStyle}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-4 font-display text-4xl font-semibold tabular-nums tracking-tight text-[#f4f6ee]">
                {card.value}
              </p>
              <p className="mt-2 text-xs text-[#798473]">{card.hint}</p>
            </Link>
          );
        })}
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <section className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0b0f09]">
          <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] px-5 py-4 sm:px-6">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#f4f6ee]">Recent enquiries</h2>
              <p className="mt-0.5 text-xs text-[#798473]">The latest five submissions from the website form.</p>
            </div>
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#c9f53b] transition-colors hover:text-[#d8fa6a]"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {recent.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.07] bg-white/[0.03] text-[#8f9a85]">
                <Inbox className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-4 font-display text-base font-semibold text-[#f4f6ee]">No enquiries yet</p>
              <p className="mt-1 max-w-sm text-sm text-[#8f9a85]">
                New submissions from the public project enquiry form will appear here automatically.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-white/[0.05]">
              {recent.map((enquiry) => (
                <li key={enquiry.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-sm font-medium text-[#f4f6ee]">{enquiry.full_name}</p>
                      <span className="text-[11px] text-[#6f7967]">{formatReferenceId(enquiry.reference_id)}</span>
                    </div>
                    <p className="mt-1 truncate text-xs text-[#9aa392]">
                      {enquiry.email} · {serviceLabel(enquiry.service)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${STATUS_BADGE_STYLES[enquiry.status]}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT_STYLES[enquiry.status]}`} aria-hidden="true" />
                      {enquiry.status}
                    </span>
                    <span className="text-[11px] whitespace-nowrap text-[#798473]">{formatEnquiryDate(enquiry.created_at)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-white/[0.07] bg-[#0b0f09] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#f4f6ee]">Status breakdown</h2>
              <p className="mt-0.5 text-xs text-[#798473]">Distribution of all {total} enquiries.</p>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#c7d0bd]">
              <Users className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <ul className="mt-5 flex flex-col gap-3">
            {ENQUIRY_STATUSES.map((status) => {
              const count = counts[status];
              const percent = total > 0 ? Math.round((count / total) * 100) : 0;
              const Icon =
                status === "New"
                  ? Sparkles
                  : status === "Contacted"
                    ? PhoneCall
                    : status === "In Progress"
                      ? Clock3
                      : status === "Completed"
                        ? CheckCircle2
                        : XCircle;
              return (
                <li key={status}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="flex items-center gap-2 text-[#c7d0bd]">
                      <Icon className="h-3.5 w-3.5 text-[#8f9a85]" aria-hidden="true" />
                      {status}
                    </span>
                    <span className="tabular-nums text-[#f4f6ee]">
                      {count}
                      <span className="ml-1.5 text-xs text-[#6f7967]">{percent}%</span>
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className={`h-full rounded-full ${STATUS_DOT_STYLES[status]}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>

          <Link
            href="/admin/enquiries?status=In+Progress"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#c9f53b] transition-colors hover:text-[#d8fa6a]"
          >
            Review in-progress enquiries
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
