export const ENQUIRY_STATUSES = [
  "New",
  "Contacted",
  "In Progress",
  "Completed",
  "Rejected",
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const ENQUIRY_SERVICES = [
  "billing",
  "web",
  "webapp",
  "mobile",
  "ai",
  "other",
] as const;

export type EnquiryService = (typeof ENQUIRY_SERVICES)[number];

export const ENQUIRY_BUDGETS = ["", "small", "medium", "large"] as const;

export type EnquiryBudget = (typeof ENQUIRY_BUDGETS)[number];

export const SERVICE_LABELS: Record<EnquiryService, string> = {
  billing: "Business Software",
  web: "Website",
  webapp: "Web Application",
  mobile: "Mobile Application",
  ai: "Smart Automation",
  other: "Something Else",
};

export const BUDGET_LABELS: Record<EnquiryBudget, string> = {
  "": "Prefer to discuss",
  small: "Small project",
  medium: "Medium project",
  large: "Larger project",
};

export const ENQUIRY_SUCCESS_MESSAGE =
  "Thank you for contacting Tech Navira. Your enquiry has been received successfully. Our team will review your requirements and get back to you soon.";

export const ENQUIRIES_PAGE_SIZE = 8;

/** User-facing reference code without the internal storage prefix. */
export function formatReferenceId(referenceId: string): string {
  return referenceId.replace(/^TN-/i, "");
}

export interface Enquiry {
  id: string;
  reference_id: string;
  full_name: string;
  email: string;
  whatsapp: string | null;
  company: string | null;
  service: string;
  budget: string;
  description: string;
  status: EnquiryStatus;
  locale: string;
  created_at: string;
  updated_at: string;
}

export interface EnquiryListFilters {
  name: string;
  email: string;
  service: string;
  status: string;
  sort: "newest" | "oldest";
}

export function isEnquiryStatus(value: unknown): value is EnquiryStatus {
  return (
    typeof value === "string" &&
    (ENQUIRY_STATUSES as readonly string[]).includes(value)
  );
}

export function isEnquiryService(value: unknown): value is EnquiryService {
  return (
    typeof value === "string" &&
    (ENQUIRY_SERVICES as readonly string[]).includes(value)
  );
}

export function serviceLabel(value: string): string {
  return isEnquiryService(value) ? SERVICE_LABELS[value] : value || "—";
}

export function budgetLabel(value: string): string {
  return (ENQUIRY_BUDGETS as readonly string[]).includes(value)
    ? BUDGET_LABELS[value as EnquiryBudget]
    : value || "Prefer to discuss";
}

const BUDGET_AMOUNT_REGEX = /^[1-9]\d{0,8}$/;
const BUDGET_NOTE_PREFIX = "\n\nMonthly budget: ₹";
const LEGACY_BUDGET_NOTE_PREFIX = "\n\nEstimated budget: ₹";

/** Numeric monthly budget entered by visitors (1–9 digits, no leading zero). */
export function isValidBudgetAmount(value: string): boolean {
  return BUDGET_AMOUNT_REGEX.test(value);
}

/**
 * The database budget column only accepts the legacy category values, so the
 * exact monthly amount is also preserved as a short note at the end of the description.
 */
export function appendBudgetNote(description: string, budgetAmount: string): string {
  return budgetAmount ? `${description}${BUDGET_NOTE_PREFIX}${budgetAmount}` : description;
}

export function splitBudgetNote(description: string): { description: string; budgetAmount: string } {
  for (const prefix of [BUDGET_NOTE_PREFIX, LEGACY_BUDGET_NOTE_PREFIX]) {
    const markerIndex = description.lastIndexOf(prefix);
    if (markerIndex === -1) continue;
    const budgetAmount = description.slice(markerIndex + prefix.length).trim();
    if (!BUDGET_AMOUNT_REGEX.test(budgetAmount)) continue;
    return { description: description.slice(0, markerIndex).trimEnd(), budgetAmount };
  }
  return { description, budgetAmount: "" };
}

export function formatBudgetAmount(amount: string): string {
  return `₹${new Intl.NumberFormat("en-IN").format(Number(amount))}/month`;
}

export function budgetForStorage(budgetAmount: string): string {
  if (!budgetAmount) return "";
  const amount = Number(budgetAmount);
  if (amount < 25000) return "small";
  if (amount < 100000) return "medium";
  return "large";
}

export function budgetDisplay(budget: string, description = ""): string {
  const savedAmount = splitBudgetNote(description).budgetAmount;
  if (savedAmount) return formatBudgetAmount(savedAmount);
  return budgetLabel(budget);
}

export const STATUS_BADGE_STYLES: Record<EnquiryStatus, string> = {
  New: "border-[#c9f53b]/30 bg-[#c9f53b]/10 text-[#d8fa6a]",
  Contacted: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  "In Progress": "border-amber-400/30 bg-amber-400/10 text-amber-300",
  Completed: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  Rejected: "border-rose-400/30 bg-rose-400/10 text-rose-300",
};

export const STATUS_DOT_STYLES: Record<EnquiryStatus, string> = {
  New: "bg-[#c9f53b]",
  Contacted: "bg-sky-400",
  "In Progress": "bg-amber-400",
  Completed: "bg-emerald-400",
  Rejected: "bg-rose-400",
};

export function formatEnquiryDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  const formatted = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(date);
  return `${formatted} IST`;
}

export function whatsappUrl(number: string): string {
  const digits = number.replace(/[^0-9]/g, "");
  return `https://wa.me/${digits}`;
}
