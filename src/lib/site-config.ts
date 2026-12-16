export const SITE_CONFIG = {
  brandName: "Tech Navira",
  email: "technavira@gmail.com",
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
} as const;
