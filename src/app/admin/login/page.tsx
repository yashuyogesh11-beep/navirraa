import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { ShieldCheck, TriangleAlert } from "lucide-react";
import { LoginForm } from "@/components/admin/LoginForm";
import { getAdminSession } from "@/lib/supabase/auth";
import { getSupabasePublicConfig } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Admin Sign In",
};

export default async function AdminLoginPage() {
  if (await getAdminSession()) {
    redirect("/admin");
  }

  const configured =
    getSupabasePublicConfig() !== null && Boolean(process.env.ADMIN_LOGIN_EMAIL?.trim());

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_55%_at_50%_0%,rgba(201,245,59,0.13),transparent_70%)]"
      />
      <div aria-hidden="true" className="admin-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative w-full max-w-md">
        <div className="mb-7 flex flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <Image
              src="/images/tech-navira-logo.png"
              alt="Tech Navira logo"
              width={44}
              height={44}
              className="h-11 w-11 rounded-xl object-contain"
              priority
            />
            <div className="text-left">
              <p className="font-display text-lg font-semibold tracking-tight text-[#f4f6ee]">Tech Navira</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c9f53b]">Admin Console</p>
            </div>
          </div>
          <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight text-[#f4f6ee]">Welcome back</h1>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#9aa392]">
            Enter the administrator password to review and manage project enquiries.
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#0b0f09]/95 p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] sm:p-7">
          {configured ? (
            <LoginForm />
          ) : (
            <div className="flex items-start gap-3 rounded-xl border border-amber-400/25 bg-amber-400/[0.07] p-4">
              <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              <div className="text-sm leading-relaxed text-amber-100">
                <p className="font-semibold">Admin sign-in is not configured</p>
                <p className="mt-1 text-amber-100/80">
                  Add{" "}
                  <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
                  <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> and{" "}
                  <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs">ADMIN_LOGIN_EMAIL</code> to the
                  environment and restart the server.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#798473]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#c9f53b]" aria-hidden="true" />
          <span>Private area — authorized administrators only. No public registration.</span>
        </div>
      </div>
    </main>
  );
}
