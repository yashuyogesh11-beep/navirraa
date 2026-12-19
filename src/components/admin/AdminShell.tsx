"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ExternalLink,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import { signOutAction } from "@/app/admin/login/actions";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox, exact: false },
] as const;

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function AdminShell({
  userEmail,
  children,
}: {
  userEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-2">
        <Image
          src="/images/tech-navira-logo.png"
          alt="Tech Navira logo"
          width={38}
          height={38}
          className="h-9 w-9 rounded-lg object-contain"
        />
        <div>
          <p className="font-display text-[15px] font-semibold tracking-tight text-[#f4f6ee]">Tech Navira</p>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c9f53b]">Admin Console</p>
        </div>
      </div>

      <p className="mt-8 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6f7967]">Workspace</p>
      <nav aria-label="Admin navigation" className="mt-2 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              aria-current={active ? "page" : undefined}
              className={cx(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-[#c9f53b]/10 text-[#d8fa6a]"
                  : "text-[#a7b19d] hover:bg-white/[0.04] hover:text-[#f4f6ee]"
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {item.label}
              {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#c9f53b]" aria-hidden="true" />}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 border-t border-white/[0.06] px-3 pt-4">
        <Link
          href="/en"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs text-[#8f9a85] transition-colors hover:text-[#c9f53b]"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          View public website
        </Link>
      </div>

      <div className="mt-auto rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#c9f53b]/10 text-[#c9f53b]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6f7967]">Signed in as</p>
            <p className="truncate text-xs text-[#d9dfd3]" title={userEmail}>
              {userEmail}
            </p>
          </div>
        </div>
        <form action={signOutAction} className="mt-3">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-[#c7d0bd] transition-colors hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign out
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[264px_minmax(0,1fr)]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen border-r border-white/[0.06] bg-[#080b06] px-4 py-6 lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile header */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/[0.06] bg-[#080b06]/95 px-4 py-3 backdrop-blur lg:hidden">
        <Link href="/admin" className="flex items-center gap-2.5">
          <Image
            src="/images/tech-navira-logo.png"
            alt="Tech Navira logo"
            width={32}
            height={32}
            className="h-8 w-8 rounded-lg object-contain"
          />
          <div>
            <p className="font-display text-sm font-semibold text-[#f4f6ee]">Tech Navira</p>
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#c9f53b]">Admin Console</p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open admin navigation"
          aria-expanded={mobileOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#d9dfd3] transition-colors hover:bg-white/[0.05]"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="presentation">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label="Admin navigation drawer"
            className="absolute inset-y-0 left-0 flex w-[280px] max-w-[85vw] flex-col overflow-y-auto border-r border-white/[0.08] bg-[#080b06] px-4 py-5 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close admin navigation"
              className="absolute right-3 top-5 inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#9aa392] transition-colors hover:bg-white/[0.05] hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      <main className="min-w-0">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10 lg:py-9">{children}</div>
      </main>
    </div>
  );
}
