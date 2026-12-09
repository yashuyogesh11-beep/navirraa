export const SITE_CONFIG = {
  brandName: "Tech Navira",
  email: "technavira@gmail.com",
  hours: "Mon – Sat · 9:30 AM – 7:00 PM IST",
  whatsappNumber: "919336439733",
  get whatsappUrl() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(
      "Hello Tech Navira, I would like to discuss a project."
    )}`;
  },
  logoSrc: "/images/tech-navira-logo.png",
  logoAlt: "Tech Navira logo",
  /** Publish only verified profiles. Leave empty until real accounts are confirmed. */
  social: [] as { label: string; href: string }[],
  /** Replace with real founder details when available. */
  founder: null as null | { name: string; role: string; bio: string },
} as const;
