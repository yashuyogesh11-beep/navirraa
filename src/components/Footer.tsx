import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SITE_CONFIG } from "@/lib/site-config";
import { container, eyebrow } from "@/lib/ui";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  const href = (path: string) => `/${locale}${path}`;
  const nav = dict.nav;

  return (
    <footer className="border-t border-border bg-surface py-10">
      <div className={container}>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link href={href("")} className="flex w-fit items-center rounded-lg" aria-label={nav.home}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-text p-2">
                <Image
                  src={SITE_CONFIG.logoSrc}
                  alt={SITE_CONFIG.logoAlt}
                  width={48}
                  height={48}
                  loading="lazy"
                  className="h-full w-auto object-contain"
                />
              </span>
              <span className="ml-2 font-display text-lg font-semibold">{SITE_CONFIG.brandName}</span>
            </Link>
            <p className="max-w-xs text-small text-text-muted">{dict.footer.intro}</p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className={eyebrow}>{dict.footer.servicesTitle}</h2>
            {dict.servicesPage.categories.map((category, index) => (
              <Link
                key={category.title}
                href={`${href("/services")}#${["software", "web", "ai", "iot"][index] ?? ""}`}
                className="text-small text-text-muted transition-colors hover:text-accent"
              >
                {category.title}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <h2 className={eyebrow}>{dict.footer.navTitle}</h2>
            <Link href={href("")} className="text-small text-text-muted hover:text-accent">{nav.home}</Link>
            <Link href={href("/services")} className="text-small text-text-muted hover:text-accent">{nav.services}</Link>
            <Link href={href("/projects")} className="text-small text-text-muted hover:text-accent">{nav.work}</Link>
            <Link href={href("/products")} className="text-small text-text-muted hover:text-accent">{nav.products}</Link>
            <Link href={href("/about")} className="text-small text-text-muted hover:text-accent">{nav.about}</Link>
            <Link href={href("/contact")} className="text-small text-text-muted hover:text-accent">{nav.contact}</Link>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className={eyebrow}>{dict.footer.contactTitle}</h2>
            <a href={`mailto:${SITE_CONFIG.email}`} className="break-all text-small text-text-muted hover:text-accent">
              {SITE_CONFIG.email}
            </a>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-small text-text-muted hover:text-accent"
            >
              {dict.common.whatsapp}
            </a>
            <p className="text-small text-text-muted">{SITE_CONFIG.hours}</p>
            {SITE_CONFIG.social.map((profile) => (
              <a
                key={profile.href}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-small text-text-muted hover:text-accent"
              >
                {profile.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-small text-text-muted">
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. {dict.footer.rights}
          </p>
          <nav aria-label={dict.footer.legalTitle} className="flex flex-wrap gap-5">
            <Link href={href("/privacy")} className="text-small text-text-muted hover:text-accent">
              {dict.footer.privacy}
            </Link>
            <Link href={href("/terms")} className="text-small text-text-muted hover:text-accent">
              {dict.footer.terms}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
