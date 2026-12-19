"use client";

import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localizedPath } from "@/i18n/config";
import { scrollToSection } from "@/lib/scroll";

interface QuoteLinkProps {
  locale: string;
  className?: string;
  children: ReactNode;
}

/**
 * Links to the Project Enquiry form. On the contact page it scrolls straight
 * to the form with the header offset instead of reloading or bouncing to the top.
 */
export function QuoteLink({ locale, className, children }: QuoteLinkProps) {
  const pathname = usePathname();
  const contactPath = localizedPath(locale, "/contact");
  const href = `${contactPath}?quote=1#enquiry`;
  const onContactPage = pathname === contactPath || pathname === `${contactPath}/`;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (!onContactPage) return;

    event.preventDefault();
    window.history.replaceState(null, "", href);
    scrollToSection("enquiry", { smooth: true });
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
