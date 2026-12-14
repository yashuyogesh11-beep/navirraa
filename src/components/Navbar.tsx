"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { ScrollProgress } from "@/components/MotionPrimitives";
import { localeCookie, localeNames, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SITE_CONFIG } from "@/lib/site-config";
import { buttonPrimary, container, cx } from "@/lib/ui";

interface NavbarProps {
  locale: Locale;
  nav: Dictionary["nav"];
  serviceItems: { id: string; title: string }[];
  productTitle: string;
}

const mainLinks = [
  { key: "home", path: "" },
  { key: "services", path: "/services" },
  { key: "work", path: "/projects" },
  { key: "products", path: "/products" },
  { key: "about", path: "/about" },
  { key: "contact", path: "/contact" },
] as const;

const shortLocale: Record<Locale, string> = { en: "EN", hi: "हिं" };

function pathForLocale(pathname: string, next: Locale) {
  const segments = pathname.split("/");
  if (segments[1] && locales.includes(segments[1] as Locale)) segments[1] = next;
  else segments.splice(1, 0, next);
  const path = segments.join("/") || `/${next}`;
  return path.endsWith("/") ? path.slice(0, -1) || `/${next}` : path;
}

function rememberLocale(next: Locale) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(localeCookie, next);
  document.cookie = `${localeCookie}=${next}; path=/; max-age=31536000; samesite=lax`;
}

export function Navbar({ locale, nav, serviceItems, productTitle }: NavbarProps) {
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

  const href = (path: string) => (path ? `/${locale}${path}` : `/${locale}`);
  const isActive = (path: string) =>
    path === "" ? pathname === href("") : pathname === href(path) || pathname.startsWith(`${href(path)}/`);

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
            onClick={() => rememberLocale(option)}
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

  return (
    <header
      className={cx(
        "sticky top-0 z-50 border-b transition-all duration-300",
        scrolled || mobileOpen
          ? "border-border/80 bg-bg/85 shadow-[0_18px_40px_-34px_rgba(10,12,9,0.4)] backdrop-blur-xl"
          : "border-transparent bg-bg/60 backdrop-blur-md"
      )}
    >
      <div className={cx(container, "flex h-[72px] items-center justify-between gap-3 py-2.5")}>
        <Link href={href("")} aria-label={nav.home} className="flex shrink-0 items-center rounded-lg">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-text p-1.5 shadow-[0_12px_24px_-16px_rgba(10,12,9,0.9)]">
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
            const hasMenu = item.key === "services" || item.key === "products";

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
                    {item.key === "services" ? nav.servicesMenu : nav.productsMenu}
                    <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  </Link>
                  <div className="my-1 h-px bg-border-light" />
                  {item.key === "services"
                    ? serviceItems.map((service) => (
                        <Link
                          key={service.id}
                          href={`${href("/services")}#${service.id}`}
                          onClick={closeMenus}
                          className="block rounded-xl px-3 py-2 text-small text-text-muted transition-colors hover:bg-surface-light hover:text-text"
                        >
                          {service.title}
                        </Link>
                      ))
                    : (
                        <Link
                          href={href("/products/navira-ledger-pro")}
                          onClick={closeMenus}
                          className="block rounded-xl px-3 py-2 text-small text-text-muted transition-colors hover:bg-surface-light hover:text-text"
                        >
                          {productTitle}
                        </Link>
                      )}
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/80 text-text backdrop-blur lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100dvh-4.5rem)] overflow-x-hidden overflow-y-auto border-t border-border bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label={nav.mobile} className={cx(container, "flex flex-col gap-1 py-5")}>
              {mainLinks.map((item, index) => (
                <Link
                  key={item.key}
                  href={href(item.path)}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cx(
                    "flex items-center justify-between rounded-xl px-3 py-3 font-display text-xl font-medium tracking-[-0.02em]",
                    isActive(item.path) ? "bg-white text-text shadow-card" : "text-text-muted"
                  )}
                >
                  {nav[item.key]}
                  <span className="font-body text-[10px] font-semibold tabular-nums text-text-subtle">
                    0{index + 1}
                  </span>
                </Link>
              ))}

              <div className="my-3 flex items-center justify-between gap-3 rounded-xl border border-border bg-white/70 p-3">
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

      <ScrollProgress />
    </header>
  );
}
