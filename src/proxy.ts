import { NextResponse, type NextRequest } from "next/server";

const locales = ["en", "hi"] as const;
type Locale = (typeof locales)[number];
const defaultLocale: Locale = "en";
const localeCookie = "tn-locale";

function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(localeCookie)?.value;
  return saved && isLocale(saved) ? saved : defaultLocale;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );

  if (hasLocale) {
    const locale = pathname.split("/")[1];
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-navira-locale", locale);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const locale = preferredLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!api|_next|images|favicon.ico|robots.txt|sitemap.xml|.*\\.[a-zA-Z0-9]+$).*)",
  ],
};
