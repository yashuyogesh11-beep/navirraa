"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { isLocale, localeCookie, localeNames, locales, type Locale } from "@/i18n/config";
import { cx, eyebrow } from "@/lib/ui";

interface LanguageChooserProps {
  locale: Locale;
  label: string;
  title: string;
  subtitle: string;
}

const AUTO_DISMISS_MS = 5000;
const DISMISSED_KEY = "tn-language-chooser";
const CHANGE_EVENT = "tn-language-chooser-change";

// timeOrigin is unique to each document load, so the chooser can reappear on a
// refresh but never during client-side navigation (even if the layout remounts).
function loadId() {
  return String(window.performance.timeOrigin);
}

function chooserState() {
  if (typeof window === "undefined") return "server";
  return window.sessionStorage.getItem(DISMISSED_KEY) === loadId() ? "dismissed" : "active";
}

function serverChooserState() {
  return "server";
}

function subscribeToChooser(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  return () => window.removeEventListener(CHANGE_EVENT, callback);
}

function dismissChooser() {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(DISMISSED_KEY, loadId());
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function pathForLocale(pathname: string, next: Locale) {
  const segments = pathname.split("/");
  if (segments[1] && isLocale(segments[1])) segments[1] = next;
  else segments.splice(1, 0, next);
  const path = segments.join("/") || `/${next}`;
  return path.endsWith("/") ? path.slice(0, -1) || `/${next}` : path;
}

function writePreference(next: Locale) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(localeCookie, next);
  document.cookie = `${localeCookie}=${next}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageChooser({ locale, label, title, subtitle }: LanguageChooserProps) {
  const pathname = usePathname();
  const state = useSyncExternalStore(subscribeToChooser, chooserState, serverChooserState);
  const visible = state === "active";

  useEffect(() => {
    if (!visible) return;

    const timer = window.setTimeout(dismissChooser, AUTO_DISMISS_MS);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismissChooser();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible]);

  if (!visible) return null;

  function choose(next: Locale) {
    writePreference(next);
    dismissChooser();
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      role="group"
      aria-label={label}
      className="fixed inset-x-3 bottom-3 z-[100] rounded-card border border-border bg-surface p-4 shadow-raised sm:inset-x-auto sm:bottom-auto sm:right-5 sm:top-20 sm:w-auto sm:p-2.5"
    >
      {/* App-style grab handle on mobile. */}
      <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-border sm:hidden" aria-hidden="true" />

      <div className="sm:flex sm:items-center sm:gap-2">
        <div className="sm:hidden">
          <p className={eyebrow}>{label}</p>
          <p className="mt-1 text-small font-semibold text-text">{title}</p>
          <p className="mt-1 text-small text-text-muted">{subtitle}</p>
        </div>
        <p className="hidden whitespace-nowrap text-small font-semibold text-text sm:block">{label}</p>

        <div className="mt-3 flex gap-2 sm:mt-0">
          {locales.map((option) => {
            const active = option === locale;
            return (
              <Link
                key={option}
                href={pathForLocale(pathname, option)}
                hrefLang={option}
                aria-current={active ? "true" : undefined}
                onClick={() => choose(option)}
                className={cx(
                  "inline-flex flex-1 items-center justify-center rounded-lg border px-3 py-2 text-small font-semibold transition-colors sm:min-w-[4.5rem] sm:px-2.5 sm:py-1.5",
                  active
                    ? "border-accent-fill bg-accent-fill text-on-accent"
                    : "border-border text-text hover:border-accent hover:text-accent"
                )}
              >
                {localeNames[option]}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-border sm:mt-2" aria-hidden="true">
        <motion.div
          className="h-full bg-accent-fill"
          initial={{ width: "100%" }}
          animate={{ width: "0%" }}
          transition={{ duration: AUTO_DISMISS_MS / 1000, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}
