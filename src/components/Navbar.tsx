"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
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

export function Navbar({ locale, nav, serviceItems, productTitle }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  const href = (path: string) => (path ? `/${locale}${path}` : `/${locale}`);
  const isActive = (path: string) =>
    path === "" ? pathname === href("") : pathname === href(path) || pathname.startsWith(`${href(path)}/`);

  return (
    <header
      className={cx(
        "sticky top-0 z-50 border-b transition-colors duration-200",
        scrolled || mobileOpen
          ? "border-border bg-surface/95 shadow-card backdrop-blur"
          : "border-border/70 bg-surface/90 backdrop-blur"
      )}
    >
      <div className={cx(container, "flex h-16 items-center justify-between gap-3 py-2.5 sm:h-18 sm:gap-4 sm:py-3")}>
        <Link href={href("")} aria-label={nav.home} className="flex shrink-0 items-center rounded-lg">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-text p-1.5 sm:h-11 sm:w-11">
            <Image
              src={SITE_CONFIG.logoSrc}
              alt={SITE_CONFIG.logoAlt}
              width={40}
              height={40}
              priority
              className="h-full w-auto object-contain"
            />
          </span>
          <span className="ml-2.5 font-display text-base font-semibold leading-tight tracking-tight text-text sm:text-lg">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        <nav
          ref={navRef}
          aria-label={nav.primary}
          className="hidden items-center gap-7 lg:flex"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("summary")) return;
            navRef.current?.querySelectorAll("details").forEach((detail) => {
              detail.open = false;
            });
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
                    "text-small font-medium transition-colors hover:text-accent",
                    active ? "text-accent" : "text-text-muted"
                  )}
                >
                  {label}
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
                    "flex cursor-pointer list-none items-center gap-1 text-small font-medium transition-colors hover:text-accent",
                    active ? "text-accent" : "text-text-muted"
                  )}
                >
                  {label}
                  <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div
                  className="absolute left-0 top-full z-50 mt-3 w-64 rounded-card border border-border bg-surface p-2 shadow-raised"
                  onClick={(event) => {
                    const detail = event.target instanceof Element ? event.target.closest("details") : null;
                    if (detail) detail.open = false;
                  }}
                >
                  <Link
                    href={href(item.path)}
                    className="block rounded-md px-3 py-2 text-small text-text-subtle transition-colors hover:bg-surface hover:text-accent"
                  >
                    {item.key === "services" ? nav.servicesMenu : nav.productsMenu}
                  </Link>
                  {item.key === "services"
                    ? serviceItems.map((service) => (
                        <Link
                          key={service.id}
                          href={`${href("/services")}#${service.id}`}
                          className="block rounded-md px-3 py-2 text-small text-text-subtle transition-colors hover:bg-surface hover:text-accent"
                        >
                          {service.title}
                        </Link>
                      ))
                    : (
                        <Link
                          href={href("/products/navira-ledger-pro")}
                          className="block rounded-md px-3 py-2 text-small text-text-subtle transition-colors hover:bg-surface hover:text-accent"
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
          <span className="hidden sm:block">
            <Link href={href("/contact")} className={buttonPrimary}>
              {nav.cta}
            </Link>
          </span>
          <button
            type="button"
            aria-label={mobileOpen ? nav.closeMenu : nav.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-text lg:hidden"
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
            transition={{ duration: 0.2 }}
            className="max-h-[calc(100vh-4.5rem)] overflow-x-hidden overflow-y-auto border-t border-border bg-surface lg:hidden"
          >
            <nav aria-label={nav.mobile} className={cx(container, "flex flex-col gap-1 py-5")}>
              {mainLinks.map((item) => (
                <Link
                  key={item.key}
                  href={href(item.path)}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cx(
                    "rounded-md px-3 py-2.5 text-body font-medium",
                    isActive(item.path) ? "bg-surface text-accent" : "text-text-subtle"
                  )}
                >
                  {nav[item.key]}
                </Link>
              ))}
              <Link
                href={href("/contact")}
                onClick={() => setMobileOpen(false)}
                className={cx(buttonPrimary, "mt-1 w-full")}
              >
                {nav.cta}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
