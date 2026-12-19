import { NextResponse, type NextRequest } from "next/server";
import { isLocale } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import { hi } from "@/i18n/dictionaries/hi";

const ALLOWED_SERVICES = new Set(["billing", "web", "webapp", "mobile", "ai", "other"]);
const ALLOWED_BUDGETS = new Set(["", "small", "medium", "large"]);
const MAX_BODY_BYTES = 16_384;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipRequestLog = new Map<string, number[]>();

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

function sanitize(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim();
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

    if (sanitize(record.website).length > 0) {
      return NextResponse.json({ ok: true, referenceId: "TN-ACCEPTED" }, { status: 200 });
    }

    const name = sanitize(record.name);
    const email = sanitize(record.email).toLowerCase();
    const whatsapp = sanitize(record.whatsapp);
    const company = sanitize(record.company);
    const service = sanitize(record.service);
    const description = sanitize(record.description);
    const budget = sanitize(record.budget);
    const quote = record.quote === true;

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2 || name.length > 100) fieldErrors.name = messages.name;
    if (!EMAIL_REGEX.test(email) || email.length > 160) fieldErrors.email = messages.email;
    if (whatsapp && !PHONE_REGEX.test(whatsapp)) fieldErrors.whatsapp = messages.whatsapp;
    if (!ALLOWED_SERVICES.has(service)) fieldErrors.service = messages.service;
    if (!ALLOWED_BUDGETS.has(budget)) fieldErrors.budget = messages.budget;
    if (description.length < 10 || description.length > 4000) fieldErrors.description = messages.description;

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { ok: false, error: messages.generic, fieldErrors },
        { status: 400 }
      );
    }

    const referenceId = `TN-${Date.now().toString(36).toUpperCase()}`;
    const payload = {
      referenceId,
      lang,
      name,
      email,
      whatsapp,
      company,
      service,
      description,
      budget,
      quote,
      receivedAt: new Date().toISOString(),
    };

    // Delivery target is configured through the environment. Never hardcode credentials in source.
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
    if (!webhookUrl) {
      // No storage or delivery destination is configured, so do not claim the enquiry was received.
      console.error("[Tech Navira enquiry] ENQUIRY_WEBHOOK_URL is not configured; enquiry was not stored.", {
        referenceId,
        lang,
        service,
        budget,
        quote,
        descriptionLength: description.length,
        receivedAt: payload.receivedAt,
      });
      return NextResponse.json(
        { ok: false, error: formMessages.unavailable },
        { status: 503 }
      );
    }

    try {
      const delivery = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10_000),
      });
      if (!delivery.ok) throw new Error(`Webhook responded ${delivery.status}`);
    } catch {
      return NextResponse.json(
        { ok: false, error: formMessages.deliveryError },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: formMessages.successTitle,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to process your request right now." }, { status: 500 });
  }
}
