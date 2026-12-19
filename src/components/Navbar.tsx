"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { ScrollProgress } from "@/components/MotionPrimitives";
import { defaultLocale, localeCookie, localeNames, locales, localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SITE_CONFIG } from "@/lib/site-config";
import { buttonPrimary, cx } from "@/lib/ui";

interface NavbarProps {
  locale: Locale;
  nav: Dictionary["nav"];
  serviceItems: { id: string; title: string }[];
}

const mainLinks = [
  { key: "home", path: "" },
  { key: "services", path: "/services" },
  // Products is temporarily hidden from the main navigation. Keep the page and its code intact.
  { key: "about", path: "/about" },
  { key: "contact", path: "/contact" },
] as const;

const shortLocale: Record<Locale, string> = { en: "EN", hi: "हिं" };

function pathForLocale(pathname: string, next: Locale) {
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] && locales.includes(segments[0] as Locale)) {
    segments.shift();
  }
  const rest = segments.length > 0 ? `/${segments.join("/")}` : "";
  if (next === defaultLocale) return rest || "/";
  return `/${next}${rest}`;
}

function rememberLocale(next: Locale) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(localeCookie, next);
  document.cookie = `${localeCookie}=${next}; path=/; max-age=31536000; samesite=lax`;
}

export function Navbar({ locale, nav, serviceItems }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Dropdowns close on outside click, Escape, or navigation — without extra state.
  useEffect(() => {
    const closeMenus = () => {
      navRef.current?.querySelectorAll("details").forEach((detail) => {
        detail.open = false;
      });
    };

    const onPointerDown = (event: PointerEvent) => {
      const root = navRef.current;
      if (root && event.target instanceof Node && root.contains(event.target)) return;
      closeMenus();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    navRef.current?.querySelectorAll("details").forEach((detail) => {
      detail.open = false;
    });
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const href = (path: string) => localizedPath(locale, path);
  const isActive = (path: string) =>
    path === ""
      ? pathname === href("") || pathname === `/${locale}`
      : pathname === href(path) || pathname.startsWith(`${href(path)}/`);

  const closeMenus = () => {
    navRef.current?.querySelectorAll("details").forEach((detail) => {
      detail.open = false;
    });
  };

  const localeToggle = (
    <div
      className="flex items-center rounded-full border border-border bg-white/70 p-0.5"
      role="group"
      aria-label={nav.language}
    >
      {locales.map((option) => {
        const active = option === locale;
        return (
          <Link
            key={option}
            href={pathForLocale(pathname, option)}
            hrefLang={option}
            aria-current={active ? "true" : undefined}
            onClick={() => {
              rememberLocale(option);
              setMobileOpen(false);
            }}
            className={cx(
              "rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors",
              active ? "bg-text text-white" : "text-text-muted hover:text-text"
            )}
          >
            {shortLocale[option]}
            <span className="sr-only"> — {localeNames[option]}</span>
          </Link>
        );
      })}
    </div>
  );

  const glassActive = scrolled || mobileOpen;

  return (
    <header
      data-site-header
      className="pointer-events-none sticky top-0 z-50 px-2.5 pt-2.5 sm:px-6 sm:pt-4"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="pointer-events-auto relative flex h-16 items-center justify-between gap-3 rounded-[22px] px-2.5 sm:px-7">
          <span
            aria-hidden="true"
            className={cx(
              "pointer-events-none absolute inset-0 rounded-[22px] transition-opacity duration-500 ease-out",
              glassActive
                ? "border border-white/70 bg-white/65 opacity-100 shadow-[0_18px_44px_-26px_rgba(10,12,9,0.42),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl backdrop-saturate-150"
                : "opacity-0"
            )}
          />
        <div className="relative z-10 flex w-full items-center justify-between gap-3">
        <Link href={href("")} aria-label={nav.home} className="flex shrink-0 items-center rounded-lg">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-bg p-1.5 ring-1 ring-border shadow-[0_12px_24px_-20px_rgba(10,12,9,0.55)]">
            <Image
              src={SITE_CONFIG.logoSrc}
              alt={SITE_CONFIG.logoAlt}
              width={40}
              height={40}
              priority
              className="h-full w-auto object-contain"
            />
          </span>
          <span className="ml-2.5 font-display text-[17px] font-semibold leading-tight tracking-[-0.02em] text-text">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        <nav
          ref={navRef}
          aria-label={nav.primary}
          className="hidden items-center gap-1 lg:flex"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("summary")) return;
            closeMenus();
          }}
        >
          {mainLinks.map((item) => {
            const active = isActive(item.path);
            const label = nav[item.key];
            const hasMenu = item.key === "services";

            if (!hasMenu) {
              return (
                <Link
                  key={item.key}
                  href={href(item.path)}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "group relative rounded-full px-3.5 py-2 text-small font-medium transition-colors",
                    active ? "text-text" : "text-text-muted hover:text-text"
                  )}
                >
                  {label}
                  <span
                    className={cx(
                      "absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-accent-fill transition-transform duration-300",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                    aria-hidden="true"
                  />
                </Link>
              );
            }

            return (
              <details
                key={item.key}
                className="group relative"
                onToggle={(event) => {
                  if (!event.currentTarget.open) return;
                  navRef.current?.querySelectorAll("details").forEach((detail) => {
                    if (detail !== event.currentTarget) detail.open = false;
                  });
                }}
              >
                <summary
                  className={cx(
                    "relative flex cursor-pointer list-none items-center gap-1 rounded-full px-3.5 py-2 text-small font-medium transition-colors hover:text-text",
                    active ? "text-text" : "text-text-muted"
                  )}
                >
                  {label}
                  <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                  <span
                    className={cx(
                      "absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-accent-fill transition-transform duration-300",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                    aria-hidden="true"
                  />
                </summary>
                <div className="absolute left-0 top-full z-50 mt-3 w-72 rounded-2xl border border-border bg-white/95 p-2 shadow-raised backdrop-blur-xl">
                  <Link
                    href={href(item.path)}
                    onClick={(event) => {
                      if (event.currentTarget.closest("details")) closeMenus();
                    }}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 text-small font-semibold text-text transition-colors hover:bg-accent-tint"
                  >
                    {nav.servicesMenu}
                    <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  </Link>
                  <div className="my-1 h-px bg-border-light" />
                  {serviceItems.map((service) => (
                    <Link
                      key={service.id}
                      href={`${href("/services")}#${service.id}`}
                      onClick={closeMenus}
                      className="block rounded-xl px-3 py-2 text-small text-text-muted transition-colors hover:bg-surface-light hover:text-text"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              </details>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden md:block">{localeToggle}</span>
          <span className="hidden sm:block lg:hidden xl:block">
            <Link href={href("/contact")} className={cx(buttonPrimary, "px-4 py-2.5")}>
              {nav.cta}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </span>
          <button
            type="button"
            aria-label={mobileOpen ? nav.closeMenu : nav.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-white/80 text-text backdrop-blur transition-colors hover:bg-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        </div>

          <ScrollProgress />
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto relative mt-2 max-h-[calc(100dvh-6rem)] overflow-x-hidden overflow-y-auto rounded-[22px] border border-white/70 bg-white/85 shadow-[0_24px_60px_-30px_rgba(10,12,9,0.45),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl lg:hidden"
            >
              <nav aria-label={nav.mobile} className="flex flex-col gap-1 px-4 py-4 sm:px-5">
                {mainLinks.map((item) => (
                  <Link
                    key={item.key}
                    href={href(item.path)}
                    aria-current={isActive(item.path) ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cx(
                      "flex items-center rounded-xl px-3 py-3 font-display text-xl font-medium tracking-[-0.02em] transition-colors",
                      isActive(item.path)
                        ? "bg-white text-text shadow-card"
                        : "text-text-muted hover:bg-white/70 hover:text-text"
                    )}
                  >
                    {nav[item.key]}
                  </Link>
                ))}

                <div className="my-3 flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-white/70 p-3">
                  <span className="text-small font-medium text-text-muted">{nav.language}</span>
                  {localeToggle}
                </div>

                <Link
                  href={href("/contact")}
                  onClick={() => setMobileOpen(false)}
                  className={cx(buttonPrimary, "w-full py-3.5")}
                >
                  {nav.cta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
