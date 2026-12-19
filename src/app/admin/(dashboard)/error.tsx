"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";

export default function AdminError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="w-full max-w-lg rounded-2xl border border-rose-400/25 bg-[#0b0f09] p-7 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-400/10 text-rose-300">
          <TriangleAlert className="h-5 w-5" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-display text-2xl font-semibold text-[#f4f6ee]">Something went wrong</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#9aa392]">
          The admin console could not complete that request. Your data is safe — please try again.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#c9f53b] px-4 py-2.5 text-sm font-semibold text-[#0a0d05] transition-colors hover:bg-[#b9e928]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Try again
        </button>
      </div>
    </div>
  );
}
