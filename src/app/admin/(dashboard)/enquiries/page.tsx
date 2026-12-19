import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ChevronRight, RotateCcw, TriangleAlert } from "lucide-react";
import { EnquiryFilters } from "@/components/admin/EnquiryFilters";
import { EnquiryManager } from "@/components/admin/EnquiryManager";
import {
  ENQUIRIES_PAGE_SIZE,
  isEnquiryService,
  isEnquiryStatus,
  type Enquiry,
  type EnquiryListFilters,
} from "@/lib/enquiries";
import { requireAdminPage } from "@/lib/supabase/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Enquiries",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function escapeLike(value: string) {
  return value.replace(/[\\%_]/g, "\\$&");
}

function EnquiriesError({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-start gap-4 rounded-2xl border border-rose-400/25 bg-rose-400/[0.06] p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-400/15 text-rose-300">
          <TriangleAlert className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-display text-lg font-semibold text-[#f4f6ee]">Could not load enquiries</h2>
          <p className="mt-0.5 text-sm text-[#c7d0bd]">{message}</p>
        </div>
      </div>
      <Link
        href="/admin/enquiries"
        className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-[#f4f6ee] transition-colors hover:bg-white/[0.05]"
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        Try again
      </Link>
    </div>
  );
}

export default async function AdminEnquiriesPage({ searchParams }: { searchParams: SearchParams }) {
  await requireAdminPage();

  const params = await searchParams;
  const single = (key: string) => {
    const value = params[key];
    if (Array.isArray(value)) return (value[0] ?? "").trim();
    return (value ?? "").trim();
  };

  const serviceValue = single("service");
  const statusValue = single("status");
  const filters: EnquiryListFilters = {
    name: single("name").slice(0, 100),
    email: single("email").slice(0, 160),
    service: isEnquiryService(serviceValue) ? serviceValue : "",
    status: isEnquiryStatus(statusValue) ? statusValue : "",
    sort: single("sort") === "oldest" ? "oldest" : "newest",
  };
  const hasActiveFilters = Boolean(filters.name || filters.email || filters.service || filters.status);

  const requestedPageRaw = Number.parseInt(single("page"), 10);
  const requestedPage = Number.isFinite(requestedPageRaw) && requestedPageRaw > 0 ? requestedPageRaw : 1;

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return <EnquiriesError message="Supabase environment variables are not configured on the server." />;
  }

  // Count matching rows first so the page number can be clamped safely.
  let countQuery = supabase.from("enquiries").select("id", { count: "exact", head: true });
  if (filters.name) countQuery = countQuery.ilike("full_name", `%${escapeLike(filters.name)}%`);
  if (filters.email) countQuery = countQuery.ilike("email", `%${escapeLike(filters.email)}%`);
  if (filters.service) countQuery = countQuery.eq("service", filters.service);
  if (filters.status) countQuery = countQuery.eq("status", filters.status);

  const { count: filteredCountRaw, error: countError } = await countQuery;
  if (countError) {
    return <EnquiriesError message="The enquiry database returned an error while counting results. Please try again." />;
  }

  const filteredCount = filteredCountRaw ?? 0;
  const totalPages = Math.max(1, Math.ceil(filteredCount / ENQUIRIES_PAGE_SIZE));
  const currentPage = Math.min(requestedPage, totalPages);
  const from = (currentPage - 1) * ENQUIRIES_PAGE_SIZE;
  const to = from + ENQUIRIES_PAGE_SIZE - 1;

  let dataQuery = supabase.from("enquiries").select("*");
  if (filters.name) dataQuery = dataQuery.ilike("full_name", `%${escapeLike(filters.name)}%`);
  if (filters.email) dataQuery = dataQuery.ilike("email", `%${escapeLike(filters.email)}%`);
  if (filters.service) dataQuery = dataQuery.eq("service", filters.service);
  if (filters.status) dataQuery = dataQuery.eq("status", filters.status);

  const [dataRes, totalAllRes] = await Promise.all([
    dataQuery
      .order("created_at", { ascending: filters.sort === "oldest" })
      .range(from, to),
    supabase.from("enquiries").select("id", { count: "exact", head: true }),
  ]);

  if (dataRes.error || totalAllRes.error) {
    return <EnquiriesError message="The enquiry database returned an error while loading results. Please try again." />;
  }

  const enquiries = (dataRes.data ?? []) as Enquiry[];
  const hasAnyEnquiries = (totalAllRes.count ?? 0) > 0;

  function pageHref(page: number) {
    const search = new URLSearchParams();
    if (filters.name) search.set("name", filters.name);
    if (filters.email) search.set("email", filters.email);
    if (filters.service) search.set("service", filters.service);
    if (filters.status) search.set("status", filters.status);
    if (filters.sort === "oldest") search.set("sort", "oldest");
    if (page > 1) search.set("page", String(page));
    const query = search.toString();
    return `/admin/enquiries${query ? `?${query}` : ""}`;
  }

  const rangeStart = filteredCount === 0 ? 0 : from + 1;
  const rangeEnd = Math.min(to + 1, filteredCount);

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c9f53b]">Workspace</p>
        <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#f4f6ee] sm:text-4xl">
          Enquiries
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9aa392]">
          Search, filter and review every project enquiry. Open any enquiry to read the full description, update its
          status or delete it.
        </p>
      </header>

      <EnquiryFilters
        key={`${filters.name}|${filters.email}|${filters.service}|${filters.status}|${filters.sort}`}
        filters={filters}
      />

      {filteredCount > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#8f9a85]" aria-live="polite">
            Showing <span className="text-[#e4eadf]">{rangeStart}–{rangeEnd}</span> of{" "}
            <span className="text-[#e4eadf]">{filteredCount}</span>{" "}
            {filteredCount === 1 ? "enquiry" : "enquiries"}
            {hasActiveFilters ? " matching your filters" : ""}
          </p>

          {totalPages > 1 && (
            <nav aria-label="Enquiries pagination" className="flex items-center gap-2">
              {currentPage > 1 ? (
                <Link
                  href={pageHref(currentPage - 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-[#e4eadf] transition-colors hover:border-[#c9f53b]/40 hover:text-[#d8fa6a]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous
                </Link>
              ) : (
                <span className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-white/[0.05] px-3 py-1.5 text-xs font-medium text-[#5f6958]">
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous
                </span>
              )}

              <span className="px-1.5 text-xs text-[#a7b19d]">
                Page {currentPage} of {totalPages}
              </span>

              {currentPage < totalPages ? (
                <Link
                  href={pageHref(currentPage + 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-[#e4eadf] transition-colors hover:border-[#c9f53b]/40 hover:text-[#d8fa6a]"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : (
                <span className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-white/[0.05] px-3 py-1.5 text-xs font-medium text-[#5f6958]">
                  Next
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              )}
            </nav>
          )}
        </div>
      )}

      <EnquiryManager
        enquiries={enquiries}
        hasActiveFilters={hasActiveFilters}
        hasAnyEnquiries={hasAnyEnquiries}
      />

      {filteredCount > 0 && totalPages > 1 && (
        <p className="text-center text-[11px] text-[#6f7967]">
          Page {currentPage} of {totalPages} · {ENQUIRIES_PAGE_SIZE} enquiries per page
        </p>
      )}
    </div>
  );
}
