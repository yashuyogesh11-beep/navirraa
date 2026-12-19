"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { SignInState } from "@/lib/admin-types";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const LOGIN_WINDOW_MS = 10 * 60_000;
const MAX_FAILED_ATTEMPTS = 8;
const failedAttempts = new Map<string, number[]>();

async function getClientIp(): Promise<string> {
  const headerStore = await headers();
  const forwarded = headerStore.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  return first || headerStore.get("x-real-ip")?.trim() || "unknown";
}

function recentFailures(ip: string, now: number): number[] {
  return (failedAttempts.get(ip) ?? []).filter((time) => now - time < LOGIN_WINDOW_MS);
}

function recordFailure(ip: string): void {
  const now = Date.now();
  const recent = recentFailures(ip, now);
  recent.push(now);
  failedAttempts.set(ip, recent);

  if (failedAttempts.size > 1000) {
    for (const [key, times] of failedAttempts.entries()) {
      const fresh = times.filter((time) => now - time < LOGIN_WINDOW_MS);
      if (fresh.length === 0) failedAttempts.delete(key);
      else failedAttempts.set(key, fresh);
    }
  }
}

export async function signInAction(formData: FormData): Promise<SignInState> {
  const password = String(formData.get("password") ?? "");
  if (password.length === 0 || password.length > 200) {
    return { error: "Enter the administrator password." };
  }

  // The login form only asks for a password. Behind the scenes it signs in to
  // a single Supabase Auth administrator account whose identifier is kept in
  // a server-only environment variable, so the password is never stored in
  // application code and Row Level Security still applies to every query.
  const adminIdentifier = process.env.ADMIN_LOGIN_EMAIL?.trim().toLowerCase();
  if (!adminIdentifier) {
    console.error("[Tech Navira admin] ADMIN_LOGIN_EMAIL is not configured.");
    return { error: "Admin sign-in is not configured yet. Contact the site owner." };
  }

  const ip = await getClientIp();
  const now = Date.now();
  if (recentFailures(ip, now).length >= MAX_FAILED_ATTEMPTS) {
    return { error: "Too many incorrect attempts. Please wait a few minutes and try again." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      error:
        "Admin sign-in is not configured yet. Add the Supabase environment variables and try again.",
    };
  }

  const { error: signInError } = await supabase.auth.signInWithPassword({
    email: adminIdentifier,
    password,
  });

  if (signInError) {
    recordFailure(ip);
    return { error: "Incorrect password." };
  }

  // Authenticated is not enough: the account must also be on the admin allowlist.
  const { data: isAdmin, error: adminError } = await supabase.rpc("is_admin");
  if (adminError || isAdmin !== true) {
    await supabase.auth.signOut();
    recordFailure(ip);
    return { error: "This account is not authorized to access the admin dashboard." };
  }

  failedAttempts.delete(ip);
  redirect("/admin");
}

export async function signOutAction(): Promise<void> {
  const supabase = await createSupabaseServerClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}
