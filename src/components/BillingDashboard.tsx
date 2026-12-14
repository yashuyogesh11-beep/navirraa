"use client";

import {
  ArrowUpRight,
  BarChart3,
  Bell,
  CheckCircle2,
  Clock,
  FileText,
  LayoutDashboard,
  Plus,
  Search,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import { Floating } from "@/components/MotionPrimitives";
import { cx } from "@/lib/ui";

function PaymentToast() {
  return (
    <div className="rounded-2xl border border-black/8 bg-white/95 p-3 shadow-[0_26px_50px_-26px_rgba(10,12,9,0.55)] backdrop-blur">
      <div className="flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-accent-fill text-on-accent">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-text-subtle">
            Payment received
          </p>
          <p className="truncate text-[11px] font-medium text-text">Aarav Traders · UPI</p>
        </div>
      </div>
      <div className="mt-2.5 flex items-end justify-between border-t border-border-light pt-2">
        <span className="font-display text-base font-semibold tracking-tight text-text">₹42,500</span>
        <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-success">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-success" />
          Just now
        </span>
      </div>
    </div>
  );
}

function GstPreview({ compact = false, brief = false }: { compact?: boolean; brief?: boolean }) {
  return (
    <div
      className={cx(
        "rounded-2xl border border-black/8 bg-white/95 p-3 shadow-[0_26px_50px_-26px_rgba(10,12,9,0.55)] backdrop-blur",
        compact && "shadow-card",
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-semibold uppercase tracking-[0.08em] text-text-subtle">
          GST invoice
        </span>
        <span className="rounded-full bg-[#eaf9d0] px-1.5 py-0.5 text-[8px] font-semibold text-[#3f5b06]">
          Filed
        </span>
      </div>
      <p className="mt-1.5 font-display text-[13px] font-semibold tracking-tight text-text">INV-2084</p>
      <p className="text-[8px] text-text-subtle">Aarav Traders · 14 Dec 2025</p>
      {brief ? null : (
        <div className="mt-2 space-y-1 border-t border-border-light pt-2 text-[8px] text-text-muted">
          <div className="flex justify-between">
            <span>Taxable</span>
            <span className="tabular-nums">₹36,016.95</span>
          </div>
          <div className="flex justify-between">
            <span>CGST 9%</span>
            <span className="tabular-nums">₹3,241.53</span>
          </div>
          <div className="flex justify-between">
            <span>SGST 9%</span>
            <span className="tabular-nums">₹3,241.53</span>
          </div>
        </div>
      )}
      <div className="mt-1.5 flex items-center justify-between border-t border-border-light pt-1.5">
        <span className="text-[8px] font-semibold uppercase tracking-[0.06em] text-text-subtle">Total</span>
        <span className="font-display text-[12px] font-semibold tabular-nums text-text">₹42,500.00</span>
      </div>
    </div>
  );
}

/**
 * A code-drawn, clearly illustrative billing dashboard.
 * Every figure below is sample interface data — not real business data.
 */
export function BillingDashboard({
  label = "Illustrative billing dashboard with sample data",
  className,
}: {
  label?: string;
  className?: string;
}) {
  const nav = [
    { label: "Overview", icon: LayoutDashboard, active: true },
    { label: "Invoices", icon: FileText, active: false },
    { label: "Customers", icon: Users, active: false },
    { label: "Reports", icon: BarChart3, active: false },
    { label: "Settings", icon: Settings, active: false },
  ];

  const stats = [
    { label: "Revenue", value: "₹12,48,600", change: "+18.4%", tone: "text-accent" },
    { label: "Outstanding", value: "₹2,36,900", change: "8 invoices", tone: "text-text-muted" },
    { label: "GST ready", value: "148", change: "invoices", tone: "text-text-muted" },
  ];

  const invoices = [
    { id: "INV-2084", customer: "Aarav Traders", amount: "₹42,500", status: "Paid" },
    { id: "INV-2083", customer: "Sunrise Stores", amount: "₹18,900", status: "Pending" },
    { id: "INV-2082", customer: "Kiran Textiles", amount: "₹63,200", status: "Overdue" },
  ];

  return (
    <div className={cx("relative mx-auto w-full min-w-0 max-w-[680px]", className)} role="img" aria-label={label}>
      <div className="dash-glow" aria-hidden="true" />

      {/* Floating payment confirmation — desktop only. */}
      <Floating className="absolute -left-5 -top-10 z-20 hidden w-[180px] lg:block">
        <PaymentToast />
      </Floating>

      <motion.div
        initial={{ opacity: 0, y: 34, scale: 0.975 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="dash-window transition-transform duration-700 will-change-transform hover:-translate-y-1"
      >
        {/* Window chrome */}
        <div className="flex items-center justify-between gap-3 border-b border-border-light bg-white/90 px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#e8b4ae]" />
            <span className="h-2 w-2 rounded-full bg-[#ead9a6]" />
            <span className="h-2 w-2 rounded-full bg-[#b9dc8a]" />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-fill" />
            Navira Ledger Pro
          </span>
          <span className="text-[9px] font-medium tabular-nums text-text-subtle">FY 2025–26</span>
        </div>

        <div className="flex" aria-hidden="true">
          {/* Sidebar */}
          <aside className="hidden w-[116px] shrink-0 flex-col justify-between border-r border-border-light bg-[#fbfaf5] p-2.5 sm:flex">
            <div>
              <div className="flex items-center gap-1.5 px-1.5 pb-3">
                <span className="grid h-5 w-5 place-items-center rounded-md bg-text text-[10px] font-bold text-accent-fill">
                  N
                </span>
                <span className="font-display text-[10px] font-semibold tracking-tight text-text">Ledger</span>
              </div>
              <nav className="flex flex-col gap-0.5">
                {nav.map((item) => (
                  <span
                    key={item.label}
                    className={cx(
                      "flex items-center gap-1.5 rounded-md px-1.5 py-1.5 text-[9px] font-medium",
                      item.active ? "bg-accent-fill text-on-accent" : "text-text-muted"
                    )}
                  >
                    <item.icon className="h-3 w-3 shrink-0" />
                    {item.label}
                  </span>
                ))}
              </nav>
            </div>
            <div className="rounded-lg border border-border-light bg-white p-2">
              <p className="text-[8px] font-semibold uppercase tracking-[0.08em] text-text-subtle">Plan</p>
              <p className="mt-0.5 text-[9px] font-medium text-text">Ledger Pro</p>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-border-light">
                <span className="block h-full w-[72%] rounded-full bg-accent-fill" />
              </div>
            </div>
          </aside>

          {/* Main panel */}
          <div className="min-w-0 flex-1 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-display text-[13px] font-semibold tracking-tight text-text">Overview</p>
                <p className="mt-0.5 text-[9px] text-text-subtle">Today, 14 December</p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="grid h-6 w-6 place-items-center rounded-md border border-border bg-white text-text-muted">
                  <Search className="h-3 w-3" />
                </span>
                <span className="grid h-6 w-6 place-items-center rounded-md border border-border bg-white text-text-muted">
                  <Bell className="h-3 w-3" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-accent-fill px-2 py-1.5 text-[9px] font-semibold text-on-accent">
                  <Plus className="h-2.5 w-2.5" />
                  New invoice
                </span>
              </div>
            </div>

            {/* Stat cards */}
            <motion.div
              variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.5 } } }}
              initial="hidden"
              animate="show"
              className="mt-3 grid grid-cols-3 gap-2"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                  }}
                  className="rounded-lg border border-border-light bg-white p-2"
                >
                  <p className="text-[8px] font-medium uppercase tracking-[0.06em] text-text-subtle">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-display text-[12px] font-semibold tabular-nums tracking-tight text-text">
                    {stat.value}
                  </p>
                  <p className={cx("mt-0.5 flex items-center gap-0.5 text-[8px] font-medium", stat.tone)}>
                    {stat.change === "+18.4%" ? <TrendingUp className="h-2.5 w-2.5" /> : null}
                    {stat.change}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Revenue chart */}
            <div className="mt-2.5 rounded-lg border border-border-light bg-white p-2.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[9px] font-semibold text-text">Sales overview</p>
                  <p className="text-[8px] text-text-subtle">Last 6 months</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent-tint px-2 py-0.5 text-[8px] font-semibold text-accent">
                  <span className="h-1 w-1 rounded-full bg-accent-fill" />
                  ₹1,04,150 average
                </span>
              </div>

              <div className="relative mt-2 h-[74px] w-full">
                <svg viewBox="0 0 320 82" className="h-full w-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="tn-chart-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#c9f53b" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#c9f53b" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[18, 38, 58, 78].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="320"
                      y2={y}
                      stroke="#eeede6"
                      strokeWidth="1"
                      strokeDasharray="3 5"
                    />
                  ))}
                  <motion.path
                    d="M0,62 C24,60 34,44 58,46 C82,48 92,30 116,33 C140,36 150,18 176,22 C202,26 212,40 238,34 C264,28 278,12 320,16 L320,82 L0,82 Z"
                    fill="url(#tn-chart-fill)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.1 }}
                  />
                  <motion.path
                    d="M0,62 C24,60 34,44 58,46 C82,48 92,30 116,33 C140,36 150,18 176,22 C202,26 212,40 238,34 C264,28 278,12 320,16"
                    fill="none"
                    stroke="#0a0c09"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.6, delay: 0.75, ease: "easeInOut" }}
                  />
                  <motion.circle
                    cx="320"
                    cy="16"
                    r="4"
                    fill="#c9f53b"
                    stroke="#0a0c09"
                    strokeWidth="1.5"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 2.1 }}
                  />
                </svg>
              </div>
              <div className="mt-1 flex justify-between text-[8px] font-medium text-text-subtle">
                {["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month) => (
                  <span key={month}>{month}</span>
                ))}
              </div>
            </div>

            {/* Invoice table */}
            <div className="mt-2.5 overflow-hidden rounded-lg border border-border-light bg-white">
              <div className="flex items-center justify-between border-b border-border-light px-2.5 py-2">
                <p className="text-[9px] font-semibold text-text">Recent invoices</p>
                <span className="inline-flex items-center gap-1 text-[8px] font-medium text-text-subtle">
                  View all <ArrowUpRight className="h-2.5 w-2.5" />
                </span>
              </div>
              <div className="divide-y divide-border-light">
                {invoices.map((invoice) => (
                  <div key={invoice.id} className="dash-row flex items-center justify-between gap-2 px-2.5 py-[6px]">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-surface-light text-[8px] font-semibold text-text-muted">
                        {invoice.customer.charAt(0)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[9px] font-medium text-text">{invoice.customer}</p>
                        <p className="text-[8px] tabular-nums text-text-subtle">{invoice.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-semibold tabular-nums text-text">{invoice.amount}</span>
                      <span
                        className={cx(
                          "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[8px] font-semibold",
                          invoice.status === "Paid" && "bg-[#eaf9d0] text-[#3f5b06]",
                          invoice.status === "Pending" && "bg-[#fbf3d8] text-[#8a6212]",
                          invoice.status === "Overdue" && "bg-[#fbe9e6] text-[#a83a2c]"
                        )}
                      >
                        {invoice.status === "Paid" ? (
                          <CheckCircle2 className="h-2 w-2" />
                        ) : (
                          <Clock className="h-2 w-2" />
                        )}
                        {invoice.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating GST preview — bottom-right corner on wide screens. */}
      <Floating slow className="absolute -right-5 -bottom-24 z-20 hidden w-[186px] lg:block">
        <GstPreview brief />
      </Floating>

      {/* On phones and tablets, show the GST preview as a normal card so it is never lost. */}
      <div className="mt-3 lg:hidden">
        <GstPreview compact />
      </div>
    </div>
  );
}
