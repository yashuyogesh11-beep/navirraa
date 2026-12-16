export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ServiceVisualKind = "billing" | "web" | "automation";

const img = (src: string, alt: string, width: number, height: number): ImageAsset => ({
  src: `/assets/images/${src}`,
  alt,
  width,
  height,
});

export const serviceImages: Record<ServiceVisualKind, { home: ImageAsset; page: ImageAsset }> = {
  billing: {
    home: img(
      "service-software-home.webp",
      "Illustrative business management dashboard with revenue, invoices and stock alerts.",
      1200,
      900
    ),
    page: img(
      "service-software-page.webp",
      "Illustrative billing and GST dashboard with invoice list, payment confirmation and filing summary.",
      1200,
      900
    ),
  },
  web: {
    home: img(
      "service-web-home.webp",
      "Illustrative home and living online store shown on a laptop and a phone.",
      1200,
      900
    ),
    page: img(
      "service-web-page.webp",
      "Illustrative online store product page on a laptop with a mobile cart and checkout screen.",
      1200,
      900
    ),
  },
  automation: {
    home: img(
      "service-automation-home.webp",
      "Illustrative workflow automation connecting a new enquiry, a task and an instant reply.",
      1200,
      900
    ),
    page: img(
      "service-automation-page.webp",
      "Illustrative workflow canvas that qualifies a lead, sends a WhatsApp reply and assigns the team.",
      1200,
      900
    ),
  },
};

export const heroImage: ImageAsset = img(
  "hero-dashboard.webp",
  "Illustrative Navira business dashboard on a laptop in studio lighting, with floating payment, invoice and inventory cards.",
  1600,
  1200
);

export const industryImages: ImageAsset[] = [
  img("business-owner.webp", "Small business owner smiling in her grocery shop in India.", 1400, 933),
  img("startup-founders.webp", "Two Indian startup founders working together on a laptop.", 1400, 933),
  img("school-lab.webp", "Students and a teacher working at computers in a modern school computer lab.", 1400, 933),
  img("retail-counter.webp", "Shop assistant and customer completing a card payment at a retail counter.", 1400, 933),
  img("service-technician.webp", "Field service technician installing and checking equipment on site.", 1400, 933),
  img("manufacturing-workshop.webp", "Textile factory worker smiling with finished fabric on a modern production line.", 1400, 933),
];
