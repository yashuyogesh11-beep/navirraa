"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  Inbox,
  Loader2,
  Mail,
  MessageCircle,
  SearchX,
  Trash2,
  TriangleAlert,
  X,
} from "lucide-react";
import { deleteEnquiry, updateEnquiryStatus } from "@/app/admin/(dashboard)/enquiries/actions";
import {
  ENQUIRY_STATUSES,
  STATUS_BADGE_STYLES,
  STATUS_DOT_STYLES,
  budgetDisplay,
  formatEnquiryDate,
  formatReferenceId,
  serviceLabel,
  splitBudgetNote,
  whatsappUrl,
  type Enquiry,
  type EnquiryStatus,
} from "@/lib/enquiries";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function StatusBadge({ status }: { status: EnquiryStatus }) {
  return (
    <span
      className={cx(
        "inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap",
        STATUS_BADGE_STYLES[status]
      )}
    >
      <span className={cx("h-1.5 w-1.5 rounded-full", STATUS_DOT_STYLES[status])} aria-hidden="true" />
      {status}
    </span>
  );
}

function localeLabel(locale: string) {
  if (locale === "hi") return "Hindi";
  if (locale === "en") return "English";
  return locale || "—";
}

function DetailItem({
  label,
  children,
  wide = false,
}: {
  label: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={cx("rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3", wide && "sm:col-span-2")}>
      <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#798473]">{label}</dt>
      <dd className="mt-1.5 break-words text-sm text-[#e4eadf]">{children}</dd>
    </div>
  );
}

interface ToastState {
  type: "success" | "error";
  message: string;
}

export function EnquiryManager({
  enquiries,
  hasActiveFilters,
  hasAnyEnquiries,
}: {
  enquiries: Enquiry[];
  hasActiveFilters: boolean;
  hasAnyEnquiries: boolean;
}) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [statusDraft, setStatusDraft] = useState<EnquiryStatus>("New");
  const [confirmTarget, setConfirmTarget] = useState<Enquiry | null>(null);
  const [pendingAction, setPendingAction] = useState<"update" | "delete" | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const selected = selectedId ? enquiries.find((item) => item.id === selectedId) ?? null : null;

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const dialogOpen = Boolean(selectedId || confirmTarget);
    if (!dialogOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape" || pendingAction) return;
      if (confirmTarget) {
        setConfirmTarget(null);
        return;
      }
      setSelectedId(null);
    }

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedId, confirmTarget, pendingAction]);

  function openDetails(enquiry: Enquiry) {
    setSelectedId(enquiry.id);
    setStatusDraft(enquiry.status);
  }

  function closeDetails() {
    if (pendingAction) return;
    setSelectedId(null);
  }

  async function handleUpdateStatus() {
    if (!selected || pendingAction) return;
    if (statusDraft === selected.status) return;

    setPendingAction("update");
    const result = await updateEnquiryStatus(selected.id, statusDraft);
    setPendingAction(null);

    if (!result.ok) {
      setToast({ type: "error", message: result.error });
      return;
    }

    setSelectedId(null);
    setToast({ type: "success", message: result.message });
    router.refresh();
  }

  async function handleConfirmDelete() {
    if (!confirmTarget || pendingAction) return;

    setPendingAction("delete");
    const result = await deleteEnquiry(confirmTarget.id);
    setPendingAction(null);

    if (!result.ok) {
      setToast({ type: "error", message: result.error });
      return;
    }

    setConfirmTarget(null);
    setSelectedId(null);
    setToast({ type: "success", message: result.message });
    router.refresh();
  }

  // -------------------------------------------------------------------------
  // Empty states
  // -------------------------------------------------------------------------
  if (!hasAnyEnquiries) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.1] bg-[#0b0f09] px-6 py-16 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.07] bg-white/[0.03] text-[#c9f53b]">
          <Inbox className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-xl font-semibold text-[#f4f6ee]">No enquiries yet</h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-[#8f9a85]">
          When a visitor submits the public project enquiry form, their details will appear here automatically with the
          status <span className="text-[#d8fa6a]">New</span>.
        </p>
        <Link
          href="/en/contact"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-[#f4f6ee] transition-colors hover:bg-white/[0.05]"
        >
          Open public enquiry form
        </Link>
      </div>
    );
  }

  if (enquiries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.1] bg-[#0b0f09] px-6 py-16 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.07] bg-white/[0.03] text-[#c9f53b]">
          <SearchX className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-xl font-semibold text-[#f4f6ee]">No enquiries match these filters</h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-[#8f9a85]">
          {hasActiveFilters
            ? "Try a different client name, email, service or status, or clear the filters to see every enquiry."
            : "There are no enquiries on this page."}
        </p>
        <Link
          href="/admin/enquiries"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#c9f53b] px-4 py-2.5 text-sm font-semibold text-[#0a0d05] transition-colors hover:bg-[#b9e928]"
        >
          Clear filters
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Desktop / laptop table */}
      <div className="hidden overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0b0f09] lg:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1040px] text-left text-sm">
            <thead className="border-b border-white/[0.06] bg-white/[0.02]">
              <tr className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8f9a85]">
                <th scope="col" className="px-5 py-3.5">Client name</th>
                <th scope="col" className="px-4 py-3.5">Email</th>
                <th scope="col" className="px-4 py-3.5">WhatsApp</th>
                <th scope="col" className="px-4 py-3.5">Service</th>
                <th scope="col" className="px-4 py-3.5">Budget</th>
                <th scope="col" className="px-4 py-3.5">Submission date</th>
                <th scope="col" className="px-4 py-3.5">Status</th>
                <th scope="col" className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {enquiries.map((enquiry) => (
                <tr key={enquiry.id} className="transition-colors hover:bg-white/[0.025]">
                  <td className="px-5 py-4 align-top">
                    <button
                      type="button"
                      onClick={() => openDetails(enquiry)}
                      className="text-left font-medium text-[#f4f6ee] transition-colors hover:text-[#c9f53b]"
                    >
                      {enquiry.full_name}
                    </button>
                    <p className="mt-0.5 text-xs text-[#798473]">{enquiry.company || formatReferenceId(enquiry.reference_id)}</p>
                  </td>
                  <td className="px-4 py-4 align-top">
                    <a
                      href={`mailto:${enquiry.email}`}
                      className="break-all text-[#c7d0bd] transition-colors hover:text-[#c9f53b]"
                    >
                      {enquiry.email}
                    </a>
                  </td>
                  <td className="px-4 py-4 align-top whitespace-nowrap">
                    {enquiry.whatsapp ? (
                      <a
                        href={whatsappUrl(enquiry.whatsapp)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#c7d0bd] transition-colors hover:text-[#c9f53b]"
                      >
                        {enquiry.whatsapp}
                      </a>
                    ) : (
                      <span className="text-[#5f6958]">—</span>
                    )}
                  </td>
                  <td className="px-4 py-4 align-top text-[#c7d0bd]">{serviceLabel(enquiry.service)}</td>
                  <td className="px-4 py-4 align-top whitespace-nowrap text-[#c7d0bd]">{budgetDisplay(enquiry.budget, enquiry.description)}</td>
                  <td className="px-4 py-4 align-top text-xs whitespace-nowrap text-[#a7b19d]">
                    {formatEnquiryDate(enquiry.created_at)}
                  </td>
                  <td className="px-4 py-4 align-top">
                    <StatusBadge status={enquiry.status} />
                  </td>
                  <td className="px-5 py-4 align-top">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openDetails(enquiry)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-medium text-[#e4eadf] transition-colors hover:border-[#c9f53b]/40 hover:text-[#d8fa6a]"
                        aria-label={`View details for ${enquiry.full_name}`}
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmTarget(enquiry)}
                        className="inline-flex items-center justify-center rounded-lg border border-transparent p-1.5 text-[#8f9a85] transition-colors hover:border-rose-400/30 hover:bg-rose-400/10 hover:text-rose-300"
                        aria-label={`Delete enquiry from ${enquiry.full_name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile / tablet cards */}
      <ul className="grid gap-3 sm:grid-cols-2 lg:hidden">
        {enquiries.map((enquiry) => (
          <li key={enquiry.id} className="rounded-2xl border border-white/[0.07] bg-[#0b0f09] p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-medium text-[#f4f6ee]">{enquiry.full_name}</p>
                <p className="mt-0.5 text-xs text-[#798473]">
                  {enquiry.company || formatReferenceId(enquiry.reference_id)}
                </p>
              </div>
              <StatusBadge status={enquiry.status} />
            </div>

            <dl className="mt-4 grid gap-2.5 text-xs">
              <div className="flex items-start gap-2">
                <dt className="w-20 shrink-0 text-[#798473]">Email</dt>
                <dd className="min-w-0 break-all text-[#c7d0bd]">
                  <a href={`mailto:${enquiry.email}`} className="hover:text-[#c9f53b]">
                    {enquiry.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-start gap-2">
                <dt className="w-20 shrink-0 text-[#798473]">WhatsApp</dt>
                <dd className="min-w-0 text-[#c7d0bd]">
                  {enquiry.whatsapp ? (
                    <a href={whatsappUrl(enquiry.whatsapp)} target="_blank" rel="noopener noreferrer" className="hover:text-[#c9f53b]">
                      {enquiry.whatsapp}
                    </a>
                  ) : (
                    <span className="text-[#5f6958]">—</span>
                  )}
                </dd>
              </div>
              <div className="flex items-start gap-2">
                <dt className="w-20 shrink-0 text-[#798473]">Service</dt>
                <dd className="min-w-0 text-[#c7d0bd]">{serviceLabel(enquiry.service)}</dd>
              </div>
              <div className="flex items-start gap-2">
                <dt className="w-20 shrink-0 text-[#798473]">Budget</dt>
                <dd className="min-w-0 text-[#c7d0bd]">{budgetDisplay(enquiry.budget, enquiry.description)}</dd>
              </div>
              <div className="flex items-start gap-2">
                <dt className="w-20 shrink-0 text-[#798473]">Submitted</dt>
                <dd className="min-w-0 text-[#c7d0bd]">{formatEnquiryDate(enquiry.created_at)}</dd>
              </div>
            </dl>

            <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#8f9a85]">{splitBudgetNote(enquiry.description).description}</p>

            <div className="mt-4 flex items-center gap-2 border-t border-white/[0.06] pt-3">
              <button
                type="button"
                onClick={() => openDetails(enquiry)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-[#e4eadf] transition-colors hover:border-[#c9f53b]/40 hover:text-[#d8fa6a]"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                View details
              </button>
              <button
                type="button"
                onClick={() => setConfirmTarget(enquiry)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-[#c7d0bd] transition-colors hover:border-rose-400/30 hover:bg-rose-400/10 hover:text-rose-300"
                aria-label={`Delete enquiry from ${enquiry.full_name}`}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Details modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDetails();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-details-title"
            className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-white/[0.1] bg-[#0b0f09] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.95)] sm:rounded-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#c9f53b]">
                  Enquiry details · {formatReferenceId(selected.reference_id)}
                </p>
                <h2 id="enquiry-details-title" className="mt-1 truncate font-display text-xl font-semibold text-[#f4f6ee]">
                  {selected.full_name}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDetails}
                disabled={pendingAction !== null}
                aria-label="Close enquiry details"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-[#a7b19d] transition-colors hover:bg-white/[0.05] hover:text-white disabled:opacity-50"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              <dl className="grid gap-3 sm:grid-cols-2">
                <DetailItem label="Full name">{selected.full_name}</DetailItem>
                <DetailItem label="Email address">
                  <a href={`mailto:${selected.email}`} className="inline-flex items-center gap-1.5 break-all text-[#d8fa6a] hover:underline">
                    <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {selected.email}
                  </a>
                </DetailItem>
                <DetailItem label="WhatsApp number">
                  {selected.whatsapp ? (
                    <a
                      href={whatsappUrl(selected.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#d8fa6a] hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {selected.whatsapp}
                    </a>
                  ) : (
                    <span className="text-[#798473]">Not provided</span>
                  )}
                </DetailItem>
                <DetailItem label="Company / organization">
                  {selected.company || <span className="text-[#798473]">Not provided</span>}
                </DetailItem>
                <DetailItem label="Required service">{serviceLabel(selected.service)}</DetailItem>
                <DetailItem label="Estimated budget">{budgetDisplay(selected.budget, selected.description)}</DetailItem>
                <DetailItem label="Submission date & time">{formatEnquiryDate(selected.created_at)}</DetailItem>
                <DetailItem label="Current status">
                  <StatusBadge status={selected.status} />
                </DetailItem>
                <DetailItem label="Last updated">{formatEnquiryDate(selected.updated_at)}</DetailItem>
                <DetailItem label="Form language">{localeLabel(selected.locale)}</DetailItem>
              </dl>

              <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#798473]">
                  Project description
                </p>
                <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-[#e4eadf]">
                  {splitBudgetNote(selected.description).description}
                </p>
              </div>

              <div className="mt-5 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                <label htmlFor="enquiry-status-select" className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8f9a85]">
                  Update status
                </label>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
                  <select
                    id="enquiry-status-select"
                    value={statusDraft}
                    onChange={(event) => setStatusDraft(event.target.value as EnquiryStatus)}
                    disabled={pendingAction !== null}
                    className="w-full rounded-xl border border-white/10 bg-[#080b06] px-3.5 py-2.5 text-sm text-[#f4f6ee] transition-colors focus:border-[#c9f53b]/70 focus:outline-none focus:ring-2 focus:ring-[#c9f53b]/20 disabled:opacity-60 sm:flex-1"
                  >
                    {ENQUIRY_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleUpdateStatus}
                    disabled={pendingAction !== null || statusDraft === selected.status}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#c9f53b] px-4 py-2.5 text-sm font-semibold text-[#0a0d05] transition-colors hover:bg-[#b9e928] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {pendingAction === "update" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                    {pendingAction === "update" ? "Updating..." : "Update status"}
                  </button>
                </div>
                {statusDraft === selected.status && (
                  <p className="mt-2 text-[11px] text-[#798473]">Choose a different status to enable updating.</p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-white/[0.07] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <button
                type="button"
                onClick={() => setConfirmTarget(selected)}
                disabled={pendingAction !== null}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-400/25 px-3.5 py-2 text-sm font-medium text-rose-300 transition-colors hover:bg-rose-400/10 disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Delete enquiry
              </button>
              <button
                type="button"
                onClick={closeDetails}
                disabled={pendingAction !== null}
                className="inline-flex items-center justify-center rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-[#e4eadf] transition-colors hover:bg-white/[0.05] disabled:opacity-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation dialog */}
      {confirmTarget && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !pendingAction) setConfirmTarget(null);
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-enquiry-title"
            aria-describedby="delete-enquiry-description"
            className="w-full max-w-md rounded-2xl border border-white/[0.1] bg-[#0c110a] p-6 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.95)]"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-400/10 text-rose-300">
              <TriangleAlert className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 id="delete-enquiry-title" className="mt-4 font-display text-xl font-semibold text-[#f4f6ee]">
              Delete this enquiry?
            </h2>
            <p id="delete-enquiry-description" className="mt-2 text-sm leading-relaxed text-[#9aa392]">
              You are about to permanently delete the enquiry from{" "}
              <span className="font-medium text-[#e4eadf]">{confirmTarget.full_name}</span>{" "}
              <span className="text-[#798473]">({formatReferenceId(confirmTarget.reference_id)})</span>. This action cannot be undone.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setConfirmTarget(null)}
                disabled={pendingAction === "delete"}
                className="inline-flex items-center justify-center rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-[#e4eadf] transition-colors hover:bg-white/[0.05] disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={pendingAction === "delete"}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {pendingAction === "delete" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {pendingAction === "delete" ? "Deleting..." : "Delete permanently"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={cx(
            "fixed bottom-5 left-1/2 z-[70] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-2xl sm:left-auto sm:right-6 sm:translate-x-0",
            toast.type === "success"
              ? "border-emerald-400/30 bg-[#0c1a12] text-emerald-100"
              : "border-rose-400/30 bg-[#1e1010] text-rose-100"
          )}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
          )}
          <span className="flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="text-current/60 transition-colors hover:text-current"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}
