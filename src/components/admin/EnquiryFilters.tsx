"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import {
  ENQUIRY_SERVICES,
  ENQUIRY_STATUSES,
  SERVICE_LABELS,
  type EnquiryListFilters,
} from "@/lib/enquiries";

const selectClass =
  "w-full rounded-xl border border-white/10 bg-[#080b06] px-3.5 py-2.5 text-sm text-[#f4f6ee] transition-colors focus:border-[#c9f53b]/70 focus:outline-none focus:ring-2 focus:ring-[#c9f53b]/20";
const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#080b06] py-2.5 pl-10 pr-3.5 text-sm text-[#f4f6ee] placeholder:text-[#68725f] transition-colors focus:border-[#c9f53b]/70 focus:outline-none focus:ring-2 focus:ring-[#c9f53b]/20";
const labelClass = "mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8f9a85]";

export function EnquiryFilters({ filters }: { filters: EnquiryListFilters }) {
  const router = useRouter();
  const [name, setName] = useState(filters.name);
  const [email, setEmail] = useState(filters.email);
  const [service, setService] = useState(filters.service);
  const [status, setStatus] = useState(filters.status);
  const [sort, setSort] = useState<EnquiryListFilters["sort"]>(filters.sort);

  // The parent passes a URL-derived key so this component remounts whenever the
  // filters change (Clear, pagination, back/forward), keeping inputs in sync.

  const hasActiveFilters = Boolean(filters.name || filters.email || filters.service || filters.status);

  function applyFilters(overrides: Partial<EnquiryListFilters> = {}) {
    const nextName = (overrides.name ?? name).trim();
    const nextEmail = (overrides.email ?? email).trim();
    const nextService = overrides.service ?? service;
    const nextStatus = overrides.status ?? status;
    const nextSort = overrides.sort ?? sort;

    const params = new URLSearchParams();
    if (nextName) params.set("name", nextName);
    if (nextEmail) params.set("email", nextEmail);
    if (nextService) params.set("service", nextService);
    if (nextStatus) params.set("status", nextStatus);
    if (nextSort === "oldest") params.set("sort", "oldest");
    const query = params.toString();
    router.push(`/admin/enquiries${query ? `?${query}` : ""}`);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    applyFilters();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/[0.07] bg-[#0b0f09] p-4 sm:p-5"
      aria-label="Filter enquiries"
    >
      <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8f9a85]">
        <SlidersHorizontal className="h-3.5 w-3.5 text-[#c9f53b]" aria-hidden="true" />
        Search &amp; filters
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[1.1fr_1.1fr_0.9fr_0.9fr_0.8fr_auto] xl:items-end">
        <div>
          <label htmlFor="filter-name" className={labelClass}>
            Client name
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77826c]" aria-hidden="true" />
            <input
              id="filter-name"
              name="name"
              type="search"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Search by client name"
              maxLength={100}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="filter-email" className={labelClass}>
            Email
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77826c]" aria-hidden="true" />
            <input
              id="filter-email"
              name="email"
              type="search"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Search by email"
              maxLength={160}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="filter-service" className={labelClass}>
            Service
          </label>
          <select
            id="filter-service"
            name="service"
            value={service}
            onChange={(event) => {
              const value = event.target.value;
              setService(value);
              applyFilters({ service: value });
            }}
            className={selectClass}
          >
            <option value="">All services</option>
            {ENQUIRY_SERVICES.map((item) => (
              <option key={item} value={item}>
                {SERVICE_LABELS[item]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-status" className={labelClass}>
            Status
          </label>
          <select
            id="filter-status"
            name="status"
            value={status}
            onChange={(event) => {
              const value = event.target.value;
              setStatus(value);
              applyFilters({ status: value });
            }}
            className={selectClass}
          >
            <option value="">All statuses</option>
            {ENQUIRY_STATUSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-sort" className={labelClass}>
            Sort
          </label>
          <select
            id="filter-sort"
            name="sort"
            value={sort}
            onChange={(event) => {
              const value = event.target.value as EnquiryListFilters["sort"];
              setSort(value);
              applyFilters({ sort: value });
            }}
            className={selectClass}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>

        <div className="flex items-center gap-2 sm:col-span-2 xl:col-span-1">
          <button
            type="submit"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#c9f53b] px-4 py-2.5 text-sm font-semibold text-[#0a0d05] transition-colors hover:bg-[#b9e928] xl:flex-none"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            Apply
          </button>
          {hasActiveFilters && (
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 px-3.5 py-2.5 text-sm font-medium text-[#c7d0bd] transition-colors hover:border-white/20 hover:bg-white/[0.04] hover:text-white"
              aria-label="Clear all filters"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear
            </Link>
          )}
        </div>
      </div>
    </form>
  );
}
