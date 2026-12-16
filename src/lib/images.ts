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
      "Illustrative GST billing dashboard with invoices, stock alerts and a sales chart.",
      1200,
      900
    ),
    page: img(
      "service-software-page.webp",
      "Illustrative billing dashboard with a GST invoice, payment confirmation and filing summary.",
      1200,
      900
    ),
  },
  web: {
    home: img(
      "service-web-home.webp",
      "Illustrative responsive online store shown on a laptop and a phone.",
      1200,
      900
    ),
    page: img(
      "service-web-page.webp",
      "Illustrative ecommerce website and mobile storefront shown on a laptop and phone.",
      1200,
      900
    ),
  },
  automation: {
    home: img(
      "service-automation-home.webp",
      "Illustrative automation flow connecting a new enquiry, a task and a reply.",
      1200,
      900
    ),
    page: img(
      "service-automation-page.webp",
      "Illustrative workflow canvas that qualifies a lead and notifies the team automatically.",
      1200,
      900
    ),
  },
};

export const industryImages: ImageAsset[] = [
  img("business-owner.webp", "Small business owner smiling in her grocery shop in India.", 1400, 933),
  img("startup-founders.webp", "Two Indian startup founders working together on a laptop.", 1400, 933),
  img("school-lab.webp", "Students and a teacher working at computers in a modern school computer lab.", 1400, 933),
  img("retail-counter.webp", "Shop assistant and customer completing a card payment at a retail counter.", 1400, 933),
  img("service-technician.webp", "Field service technician installing and checking equipment on site.", 1400, 933),
  img("manufacturing-workshop.webp", "Workers operating machinery in a manufacturing workshop.", 1400, 933),
];
