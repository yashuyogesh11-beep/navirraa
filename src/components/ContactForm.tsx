"use client";

import { useRef, useState } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2, MessageSquare } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { appendBudgetNote, isValidBudgetAmount } from "@/lib/enquiries";
import { buildEnquiryWhatsAppUrl } from "@/lib/enquiry-whatsapp";
import { SITE_CONFIG } from "@/lib/site-config";
import { buttonLime, buttonPrimary, cx, input, label } from "@/lib/ui";

interface ContactFormProps {
  locale: Locale;
  dict: Dictionary;
  quote?: boolean;
}

interface FormState {
  name: string;
  email: string;
  whatsapp: string;
  company: string;
  service: string;
  description: string;
  budget: string;
  website: string;
}

const emptyForm: FormState = {
  name: "",
  email: "",
  whatsapp: "",
  company: "",
  service: "billing",
  description: "",
  budget: "",
  website: "",
};

export function ContactForm({ locale, dict, quote = false }: ContactFormProps) {
  const formDict = dict.contactPage.form;
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [whatsappLink, setWhatsappLink] = useState("");
  const [whatsappOpened, setWhatsappOpened] = useState(false);
  const submittingRef = useRef(false);

  const set = (key: keyof FormState, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  function validate(): Record<string, string> {
    const next: Record<string, string> = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const whatsapp = form.whatsapp.trim();
    const company = form.company.trim();
    const description = form.description.trim();
    const budget = form.budget.trim();

    if (name.length < 2 || name.length > 100) next.name = formDict.validation.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 160) next.email = formDict.validation.email;
    if (!/^\+?[0-9][0-9\s-]{6,20}$/.test(whatsapp)) next.whatsapp = formDict.validation.whatsapp;
    if (company.length < 2 || company.length > 150) next.company = formDict.validation.company;
    if (!isValidBudgetAmount(budget)) next.budget = formDict.validation.budget;
    if (description.length < 10 || description.length > 4000) {
      next.description = formDict.validation.description;
    } else if (isValidBudgetAmount(budget) && appendBudgetNote(description, budget).length > 4000) {
      next.description = formDict.validation.description;
    }
    return next;
  }

  function openWhatsApp(url: string): boolean {
    try {
      const popup = window.open(url, "_blank");
      if (!popup) return false;
      try {
        popup.opener = null;
      } catch {
        // Some browsers disallow writing opener; the opened tab is still usable.
      }
      return true;
    } catch {
      return false;
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current || status === "submitting") return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setFeedback(formDict.validation.generic);
      setWhatsappLink("");
      setWhatsappOpened(false);
      return;
    }

    const submitted = { ...form, budget: form.budget.trim() };
    submittingRef.current = true;
    setStatus("submitting");
    setFeedback("");
    setWhatsappLink("");
    setWhatsappOpened(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...submitted, quote, lang: locale }),
      });
      let data: {
        ok?: boolean;
        error?: string;
        message?: string;
        fieldErrors?: Record<string, string>;
        referenceId?: string;
      } = {};
      try {
        data = await response.json();
      } catch {
        // Fall through to the status-based error below when the response is not JSON.
      }

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setStatus("error");
        setFeedback(data.error || (response.status >= 500 ? formDict.deliveryError : formDict.errorBody));
        return;
      }

      // Validation succeeded; open WhatsApp with the prepared enquiry message.
      const reference = data.referenceId || "";
      const nextWhatsAppLink = buildEnquiryWhatsAppUrl({
        referenceId: reference,
        name: submitted.name,
        email: submitted.email,
        whatsapp: submitted.whatsapp,
        company: submitted.company,
        service: submitted.service,
        budget: submitted.budget,
        description: submitted.description,
      });

      setStatus("success");
      setReferenceId(reference);
      setFeedback(data.message || formDict.successBody);
      setForm(emptyForm);
      setErrors({});
      setWhatsappLink(nextWhatsAppLink);
      setWhatsappOpened(openWhatsApp(nextWhatsAppLink));
    } catch {
      setStatus("error");
      setFeedback(formDict.validation.network);
    } finally {
      submittingRef.current = false;
    }
  }

  const errorFor = (key: string) =>
    errors[key] ? <span className="text-small text-error">{errors[key]}</span> : null;

  return (
    <form
      onSubmit={submit}
      noValidate
      aria-busy={status === "submitting"}
      className="flex flex-col gap-6 rounded-card border border-border/80 bg-white/85 p-6 shadow-card backdrop-blur sm:p-8"
    >
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => set("website", e.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          {formDict.name}
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={formDict.namePlaceholder}
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className={input}
          />
          {errorFor("name")}
        </label>
        <label className={label}>
          {formDict.email}
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={formDict.emailPlaceholder}
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className={input}
          />
          {errorFor("email")}
        </label>
        <label className={label}>
          {formDict.whatsapp}
          <input
            name="whatsapp"
            type="tel"
            required
            placeholder={formDict.whatsappPlaceholder}
            value={form.whatsapp}
            onChange={(e) => set("whatsapp", e.target.value)}
            aria-invalid={Boolean(errors.whatsapp)}
            className={input}
          />
          {errorFor("whatsapp")}
        </label>
        <label className={label}>
          {formDict.company}
          <input
            name="company"
            type="text"
            required
            autoComplete="organization"
            placeholder={formDict.companyPlaceholder}
            value={form.company}
            onChange={(e) => set("company", e.target.value)}
            aria-invalid={Boolean(errors.company)}
            className={input}
          />
          {errorFor("company")}
        </label>
        <label className={label}>
          {formDict.service}
          <select name="service" value={form.service} onChange={(e) => set("service", e.target.value)} className={input}>
            {formDict.services.map((service) => (
              <option key={service.value} value={service.value}>
                {service.label}
              </option>
            ))}
          </select>
          {errorFor("service")}
        </label>
        <label className={label}>
          {formDict.budget}
          <input
            name="budget"
            type="number"
            inputMode="numeric"
            required
            min={500}
            step={50}
            placeholder={formDict.budgetPlaceholder}
            value={form.budget}
            onChange={(e) => set("budget", e.target.value)}
            aria-invalid={Boolean(errors.budget)}
            className={input}
          />
          {errorFor("budget")}
        </label>
      </div>

      <label className={label}>
        {formDict.description}
        <textarea
          name="description"
          rows={5}
          required
          placeholder={formDict.descriptionPlaceholder}
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          aria-invalid={Boolean(errors.description)}
          className={input}
        />
        {errorFor("description")}
      </label>

      {quote && <p className="text-small text-text-muted">{formDict.quoteNote}</p>}

      {status === "success" && (
        <div role="status" aria-live="polite" className="flex gap-3 rounded-lg border border-success/30 bg-success/5 p-4">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-small font-semibold text-text">{formDict.successTitle}</p>
            <p className="text-small text-text-muted">{feedback}</p>
            {referenceId && <p className="text-small text-success">{referenceId}</p>}
            {whatsappLink && (
              <>
                <p className="text-small text-text-muted">
                  {whatsappOpened ? formDict.whatsappOpened : formDict.whatsappBlocked}
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cx(buttonLime, "mt-1 w-fit px-4 py-2.5")}
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  {formDict.openWhatsapp}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </>
            )}
          </div>
        </div>
      )}

      {status === "error" && feedback && (
        <div role="alert" aria-live="polite" className="flex gap-3 rounded-lg border border-error/30 bg-error/5 p-4">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-error" aria-hidden="true" />
          <div>
            <p className="text-small font-semibold text-error">{formDict.errorTitle}</p>
            <p className="text-small text-text-muted">{feedback}</p>
            {Object.keys(errors).length === 0 && (
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-small font-semibold">
                <a href={`mailto:${SITE_CONFIG.email}`} className="break-all text-accent hover:underline">
                  {SITE_CONFIG.email}
                </a>
                <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                  {dict.common.whatsapp}
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-small text-text-muted">{formDict.footnote}</p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className={cx(buttonPrimary, "w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto")}
        >
          {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {status === "submitting" ? formDict.submitting : formDict.submit}
        </button>
      </div>
    </form>
  );
}
