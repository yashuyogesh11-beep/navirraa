import { BUDGET_LABELS, SERVICE_LABELS, formatBudgetAmount, isValidBudgetAmount, type EnquiryBudget, type EnquiryService } from "@/lib/enquiries";
import { SITE_CONFIG } from "@/lib/site-config";

export interface EnquiryWhatsAppDetails {
  referenceId?: string;
  name: string;
  email: string;
  whatsapp?: string;
  company?: string;
  service: string;
  budget?: string;
  description: string;
}

function serviceText(value: string): string {
  return value in SERVICE_LABELS ? SERVICE_LABELS[value as EnquiryService] : value;
}

function budgetText(value: string): string {
  if (isValidBudgetAmount(value)) return formatBudgetAmount(value);
  return value in BUDGET_LABELS ? BUDGET_LABELS[value as EnquiryBudget] : value;
}

/** Builds a concise, professional WhatsApp message from the submitted form details. */
export function buildEnquiryWhatsAppMessage(details: EnquiryWhatsAppDetails): string {
  const lines: string[] = [
    "Hello Tech Navira,",
    "",
    "I have just submitted a project enquiry through your website.",
    "",
  ];

  if (details.referenceId) lines.push(`*Reference:* ${details.referenceId}`);
  lines.push(`*Name:* ${details.name.trim()}`);
  lines.push(`*Email:* ${details.email.trim()}`);

  const whatsapp = details.whatsapp?.trim();
  if (whatsapp) lines.push(`*WhatsApp:* ${whatsapp}`);

  const company = details.company?.trim();
  if (company) lines.push(`*Company / Institution:* ${company}`);

  lines.push(`*Service:* ${serviceText(details.service)}`);

  const budget = details.budget?.trim();
  if (budget) lines.push(`*Monthly budget:* ${budgetText(budget)}`);

  lines.push("", "*Project details:*", details.description.trim(), "", "Please let me know the next steps. Thank you!");
  return lines.join("\n");
}

/** Standard wa.me click-to-chat URL using the site's configured WhatsApp number. */
export function buildEnquiryWhatsAppUrl(details: EnquiryWhatsAppDetails): string {
  const number = SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, "");
  const message = buildEnquiryWhatsAppMessage(details);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
