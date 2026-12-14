import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SITE_CONFIG } from "@/lib/site-config";
import { container } from "@/lib/ui";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  const href = (path: string) => `/${locale}${path}`;
  const nav = dict.nav;
  const label = "text-label uppercase text-accent-fill";

  return (
    <footer className="section-dark relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-accent-fill/10 blur-[110px]"
      />

      <div className={container}>
        <div className="relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div className="flex flex-col gap-5">
            <Link href={href("")} className="flex w-fit items-center rounded-lg" aria-label={nav.home}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-white/10 p-1.5 ring-1 ring-white/15">
                <Image
                  src={SITE_CONFIG.logoSrc}
                  alt={SITE_CONFIG.logoAlt}
                  width={44}
                  height={44}
                  loading="lazy"
                  className="h-full w-auto object-contain"
                />
              </span>
              <span className="ml-2.5 font-display text-lg font-semibold tracking-[-0.02em] text-white">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="max-w-xs text-small leading-relaxed text-white/60">{dict.footer.intro}</p>
            <Link
              href={href("/contact")}
              className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-small font-semibold text-white transition-colors hover:border-accent-fill hover:text-accent-fill"
            >
              {nav.cta}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className={label}>{dict.footer.servicesTitle}</h2>
            <div className="mt-1 flex flex-col gap-2.5">
              {dict.servicesPage.categories.map((category, index) => (
                <Link
                  key={category.title}
                  href={`${href("/services")}#${["software", "web", "ai", "iot"][index] ?? ""}`}
                  className="text-small text-white/60 transition-colors hover:text-accent-fill"
                >
                  {category.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className={label}>{dict.footer.navTitle}</h2>
            <div className="mt-1 flex flex-col gap-2.5">
              <Link href={href("")} className="text-small text-white/60 transition-colors hover:text-accent-fill">{nav.home}</Link>
              <Link href={href("/services")} className="text-small text-white/60 transition-colors hover:text-accent-fill">{nav.services}</Link>
              <Link href={href("/projects")} className="text-small text-white/60 transition-colors hover:text-accent-fill">{nav.work}</Link>
              <Link href={href("/products")} className="text-small text-white/60 transition-colors hover:text-accent-fill">{nav.products}</Link>
              <Link href={href("/about")} className="text-small text-white/60 transition-colors hover:text-accent-fill">{nav.about}</Link>
              <Link href={href("/contact")} className="text-small text-white/60 transition-colors hover:text-accent-fill">{nav.contact}</Link>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className={label}>{dict.footer.contactTitle}</h2>
            <div className="mt-1 flex flex-col gap-3">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="break-all text-small text-white/60 transition-colors hover:text-accent-fill"
              >
                {SITE_CONFIG.email}
              </a>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-small text-white/60 transition-colors hover:text-accent-fill"
              >
                {dict.common.whatsapp}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <p className="text-small text-white/40">{SITE_CONFIG.hours}</p>
              {SITE_CONFIG.social.map((profile) => (
                <a
                  key={profile.href}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-small text-white/60 transition-colors hover:text-accent-fill"
                >
                  {profile.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-small text-white/40">
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. {dict.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <nav aria-label={dict.footer.legalTitle} className="flex flex-wrap gap-5">
              <Link href={href("/privacy")} className="text-small text-white/40 transition-colors hover:text-accent-fill">
                {dict.footer.privacy}
              </Link>
              <Link href={href("/terms")} className="text-small text-white/40 transition-colors hover:text-accent-fill">
                {dict.footer.terms}
              </Link>
            </nav>
            <Link
              href={href("")}
              aria-label="Back to top"
              className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-accent-fill hover:text-accent-fill"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative select-none overflow-hidden px-4 pb-2"
      >
        <p className="whitespace-nowrap text-center font-display text-[clamp(3.5rem,13.5vw,12rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-white/[0.045]">
          TECH NAVIRA
        </p>
      </div>
    </footer>
  );
}
