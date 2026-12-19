"use client";

import { useState, useTransition } from "react";
import { AlertCircle, Loader2, LockKeyhole, LogIn, Mail } from "lucide-react";
import { signInAction } from "@/app/admin/login/actions";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[#080b06] px-4 py-3 text-sm text-[#f4f6ee] placeholder:text-[#68725f] transition-colors focus:border-[#c9f53b]/70 focus:outline-none focus:ring-2 focus:ring-[#c9f53b]/20 disabled:opacity-70";

export function LoginForm() {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const formData = new FormData(event.currentTarget);
    setError("");
    startTransition(async () => {
      const result = await signInAction(formData);
      if (result?.error) setError(result.error);
    });
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-2">
        <label htmlFor="admin-email" className="text-xs font-medium uppercase tracking-[0.12em] text-[#9aa392]">
          Email address
        </label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77826c]" aria-hidden="true" />
          <input
            id="admin-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="admin@your-domain.com"
            disabled={pending}
            className={`${fieldClass} pl-10`}
            aria-invalid={Boolean(error)}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="admin-password" className="text-xs font-medium uppercase tracking-[0.12em] text-[#9aa392]">
          Password
        </label>
        <div className="relative">
          <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77826c]" aria-hidden="true" />
          <input
            id="admin-password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            placeholder="Enter your password"
            disabled={pending}
            className={`${fieldClass} pl-10`}
            aria-invalid={Boolean(error)}
          />
        </div>
      </div>

      {error && (
        <div role="alert" aria-live="polite" className="flex items-start gap-3 rounded-xl border border-rose-400/25 bg-rose-400/[0.07] px-4 py-3">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
          <p className="text-sm text-rose-100">{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#c9f53b] px-5 py-3.5 text-sm font-semibold text-[#0a0d05] transition-colors hover:bg-[#b9e928] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <LogIn className="h-4 w-4" aria-hidden="true" />
        )}
        {pending ? "Signing in..." : "Sign in to dashboard"}
      </button>
    </form>
  );
}
