import { createHash, randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { isLocale } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import { hi } from "@/i18n/dictionaries/hi";
import {
  ENQUIRY_SERVICES,
  ENQUIRY_SUCCESS_MESSAGE,
  appendBudgetNote,
  budgetForStorage,
  isValidBudgetAmount,
} from "@/lib/enquiries";
import { createSupabaseAnonClient } from "@/lib/supabase/public";

const ALLOWED_SERVICES = new Set<string>(ENQUIRY_SERVICES);
const MAX_BODY_BYTES = 16_384;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 2 * 60_000;

const ipRequestLog = new Map<string, number[]>();
const recentSubmissions = new Map<string, { referenceId: string; expiresAt: number }>();

function pruneRecentSubmissions(now: number) {
  if (recentSubmissions.size <= 500) return;
  for (const [key, entry] of recentSubmissions) {
    if (entry.expiresAt <= now) recentSubmissions.delete(key);
  }
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  return first || request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (ipRequestLog.get(ip) || []).filter((time) => time > windowStart);

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    ipRequestLog.set(ip, timestamps);
    return {
      limited: true,
      retryAfterSec: Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)),
    };
  }

  timestamps.push(now);
  ipRequestLog.set(ip, timestamps);

  if (ipRequestLog.size > 1000) {
    for (const [key, times] of ipRequestLog.entries()) {
      const fresh = times.filter((time) => time > windowStart);
      if (fresh.length === 0) ipRequestLog.delete(key);
      else ipRequestLog.set(key, fresh);
    }
  }

  return { limited: false, retryAfterSec: 0 };
}

function sanitize(value: unknown, multiline = false): string {
  if (typeof value !== "string") return "";
  const withoutTags = value.replace(/<[^>]*>/g, "");
  if (multiline) {
    return withoutTags
      .replace(/\r\n?/g, "\n")
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }
  return withoutTags.replace(/[\u0000-\u001F\u007F]/g, " ").trim();
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^\+?[0-9][0-9\s-]{6,20}$/;

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return NextResponse.json({ ok: false, error: "Unsupported content type." }, { status: 415 });
    }

    const rateCheck = isRateLimited(getClientIp(request));
    if (rateCheck.limited) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please wait a moment before trying again." },
        { status: 429, headers: { "Retry-After": String(rateCheck.retryAfterSec) } }
      );
    }

    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "Request payload too large." }, { status: 413 });
    }

    let body: unknown;
    try {
      body = JSON.parse(rawText);
    } catch {
      return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
    }

    const record = body as Record<string, unknown>;
    const lang = isLocale(String(record.lang)) ? (String(record.lang) as "en" | "hi") : "en";
    const messages = lang === "hi" ? hi.contactPage.form.validation : en.contactPage.form.validation;
    const formMessages = lang === "hi" ? hi.contactPage.form : en.contactPage.form;

    // Honeypot field: bots that fill every input are rejected without touching the database.
    if (sanitize(record.website).length > 0) {
      return NextResponse.json({ ok: false, error: formMessages.spam }, { status: 400 });
    }

    const name = sanitize(record.name);
    const email = sanitize(record.email).toLowerCase();
    const whatsapp = sanitize(record.whatsapp);
    const company = sanitize(record.company);
    const service = sanitize(record.service);
    const description = sanitize(record.description, true);
    const budget = sanitize(record.budget);

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2 || name.length > 100) fieldErrors.name = messages.name;
    if (!EMAIL_REGEX.test(email) || email.length > 160) fieldErrors.email = messages.email;
    if (!PHONE_REGEX.test(whatsapp)) fieldErrors.whatsapp = messages.whatsapp;
    if (company.length < 2 || company.length > 150) fieldErrors.company = messages.company;
    if (!ALLOWED_SERVICES.has(service)) fieldErrors.service = messages.service;
    if (!isValidBudgetAmount(budget)) fieldErrors.budget = messages.budget;
    if (description.length < 10 || description.length > 4000) fieldErrors.description = messages.description;
    const descriptionToStore = !fieldErrors.budget ? appendBudgetNote(description, budget) : description;
    if (!fieldErrors.description && descriptionToStore.length > 4000) {
      fieldErrors.description = messages.description;
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { ok: false, error: messages.generic, fieldErrors },
        { status: 400 }
      );
    }

    // Identical resubmissions within a short window reuse the saved enquiry
    // instead of inserting a duplicate row. The client also locks the button.
    const fingerprint = createHash("sha256")
      .update([email, name.toLowerCase(), whatsapp, company, service, budget, description, lang].join("\u0000"))
      .digest("hex");
    const now = Date.now();
    const recent = recentSubmissions.get(fingerprint);
    if (recent && recent.expiresAt > now) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: recent.referenceId,
          message: ENQUIRY_SUCCESS_MESSAGE,
        },
        { status: 200 }
      );
    }

    const supabase = createSupabaseAnonClient();
    if (!supabase) {
      // Storage is not configured, so never claim the enquiry was received.
      console.error("[Tech Navira enquiry] Supabase environment variables are not configured; enquiry was not stored.");
      return NextResponse.json(
        { ok: false, error: formMessages.unavailable },
        { status: 503 }
      );
    }

    // Users see a short code without any prefix; the internal "TN-" prefix is
    // kept only in storage to satisfy the existing database reference constraint.
    const referenceId = randomBytes(4).toString("hex").toUpperCase();

    const { error: insertError } = await supabase.from("enquiries").insert({
      reference_id: `TN-${referenceId}`,
      full_name: name,
      email,
      whatsapp: whatsapp || null,
      company: company || null,
      service,
      budget: budgetForStorage(budget),
      description: descriptionToStore,
      locale: lang,
    });

    if (insertError) {
      console.error("[Tech Navira enquiry] Failed to store enquiry in Supabase", {
        code: insertError.code,
        message: insertError.message,
        referenceId,
      });

      if (insertError.code === "P0001") {
        return NextResponse.json(
          { ok: false, error: formMessages.rateLimited },
          { status: 429 }
        );
      }

      return NextResponse.json(
        { ok: false, error: formMessages.deliveryError },
        { status: 502 }
      );
    }

    // Success is only returned after Supabase confirms the row was inserted.
    // created_at is set by the database default to the submission timestamp.
    pruneRecentSubmissions(now);
    recentSubmissions.set(fingerprint, {
      referenceId,
      expiresAt: now + DUPLICATE_WINDOW_MS,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: ENQUIRY_SUCCESS_MESSAGE,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process your request right now." },
      { status: 500 }
    );
  }
}
