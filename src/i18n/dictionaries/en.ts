export const en = {
  meta: {
    siteName: "Tech Navira",
    tagline: "Practical technology for growing businesses",
  },
  nav: {
    home: "Home",
    services: "Services",
    products: "Products",
    about: "About Us",
    contact: "Contact",
    cta: "Discuss Your Project",
    language: "Language",
    primary: "Primary navigation",
    mobile: "Mobile navigation",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    skip: "Skip to content",
    servicesMenu: "Explore services",
  },
  languagePrompt: {
    title: "Choose your language",
    subtitle: "Choose English or हिन्दी — closes in 5 seconds.",
  },
  common: {
    discuss: "Discuss your project",
    requestQuote: "Request a Quote",
    whatsapp: "Chat on WhatsApp",
    illustrative: "Illustrative interface",
    illustrativeDisclaimer: "* Illustrative interface — not an actual product",
  },
  home: {
    hero: {
      title: "Technology that makes business simpler.",
      description:
        "We build the tools that help you send bills faster, keep track of stock, save time on repetitive work and stay in control. Explained in plain language, built around how you actually work.",
      primary: "See what we can do",
      secondary: "Talk to us",
      visualCaption: "What changes for your business",
      points: [
        { title: "Less admin", desc: "Spend less time on paperwork and more time on customers." },
        { title: "Clear answers", desc: "Know where your money, stock and orders stand." },
        { title: "Built for you", desc: "Tools that fit your work, not the other way around." },
      ],
    },
    services: {
      eyebrow: "What we do",
      title: "Three ways we can help",
      subtitle: "Each service starts with a problem you have and ends with work that gets easier.",
      items: [
        {
          title: "Business software",
          description:
            "Bills, records and reports live in different notebooks and spreadsheets. We build one simple tool for billing, customer records and daily reports.",
          visual: "billing" as const,
        },
        {
          title: "Websites & apps",
          description:
            "Customers cannot find you, or your site is hard to use on a phone. We build a clear, fast website or app that works on every screen.",
          visual: "web" as const,
        },
        {
          title: "Smart automation",
          description:
            "Your team copies the same details between tools every day. We connect your tools so information moves on its own.",
          visual: "automation" as const,
        },
      ],
      cta: "See all services",
    },
    why: {
      eyebrow: "Why Tech Navira",
      title: "A partner you can work with clearly",
      subtitle: "Straight answers, practical work and no black boxes.",
      items: [
        { title: "We start with your problem", desc: "No fixed package. We ask what is slowing you down and build from there." },
        { title: "Plain language, always", desc: "You know what is happening, what comes next and what you are approving." },
        { title: "Practical and supportable", desc: "Useful today, easy to grow tomorrow, with support terms agreed up front." },
      ],
    },
    process: {
      eyebrow: "How we work",
      title: "Five clear steps",
      subtitle: "You always know what is happening, what comes next and what you are approving.",
      steps: [
        { title: "Tell us the problem", desc: "We listen and agree what needs fixing." },
        { title: "See the plan", desc: "You see the screens and steps before we build." },
        { title: "Build in stages", desc: "Regular updates, with feedback from you along the way." },
        { title: "Check it works", desc: "We test on real devices and fix what we find." },
        { title: "Launch and support", desc: "A clean handover and support as agreed." },
      ],
    },
    industries: {
      eyebrow: "Who we can work with",
      title: "Businesses we can help",
      subtitle: "These are the kinds of organisations we are ready to serve — not existing clients.",
      items: [
        { title: "Small businesses", desc: "Replace spreadsheets and repeated manual work." },
        { title: "Startups", desc: "Test an idea with a first working product." },
        { title: "Schools & colleges", desc: "Manage students, staff and learning activities." },
        { title: "Shops & online stores", desc: "Orders, customers and stock in one view." },
        { title: "Service businesses", desc: "Bookings, customers and daily operations." },
        { title: "Workshops & factories", desc: "Production, stock and daily records in one simple view." },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Common questions",
      subtitle: "Straight answers, in plain language.",
      items: [
        { q: "What can Tech Navira build for my business?", a: "Business software, websites and apps, and smart automation. We start with your problem, not a fixed package." },
        { q: "How much will it cost?", a: "It depends on what you need. We discuss the work first, then share a quotation. Support terms are agreed separately." },
        { q: "How long will it take?", a: "It depends on the size of the project. You will see a clear plan and regular updates before and during the build." },
        { q: "Do you work with small businesses and startups?", a: "Yes. We can start with one practical tool that solves a clear problem and grow from there." },
        { q: "How do I get started?", a: "Send the enquiry form or message us on WhatsApp. Tell us what is slowing you down and we will suggest a next step." },
      ],
    },
    final: {
      title: "Have a problem we can solve?",
      description: "Tell us what is slowing your business down. We will suggest a practical next step in plain language.",
      cta: "Talk to us",
    },
  },
  servicesPage: {
    heroTitle: "Simple tools for real business problems",
    heroDesc: "Tell us what is taking too much time or causing mistakes. We will build a tool that fits your work — and explain every step clearly.",
    cta: "Talk to us",
    sectionTitle: "What we can build for you",
    sectionSubtitle: "Three areas, one approach: understand the problem, build the tool, make work easier.",
    categories: [
      {
        title: "Business software",
        description:
          "Billing, stock, customer records and daily reports, all in one simple tool. Your team stops copying the same details between notebooks and spreadsheets.",
        visual: "billing" as const,
      },
      {
        title: "Websites & apps",
        description:
          "A clear, fast website or app that works properly on a phone. Customers understand what you offer and can send an enquiry without confusion.",
        visual: "web" as const,
      },
      {
        title: "Smart automation",
        description:
          "We connect the tools you already use so information moves on its own. Enquiries, reminders and follow-ups stop slipping through the gaps.",
        visual: "automation" as const,
      },
    ],
    beforeAfter: {
      eyebrow: "The difference",
      title: "From daily friction to a clear flow",
      beforeTitle: "Before",
      before: [
        "Numbers spread across notebooks and files",
        "Chasing answers and re-entering the same details",
        "Problems noticed only after they happen",
      ],
      afterTitle: "After",
      after: [
        "Bills, stock and customers in one place",
        "Information moves without copy-paste",
        "Alerts and reports when you need them",
      ],
    },
    quote: {
      title: "Clear quotations, no guesswork",
      desc: "We do not publish fixed prices because every project is different. We discuss the scope first; the quotation follows from that conversation.",
      points: [
        "Pricing depends on the actual requirements.",
        "Timeline depends on complexity and scope.",
        "Maintenance and support are agreed separately.",
        "You know what is included before work begins.",
      ],
      cta: "Request a Quote",
    },
  },
  productsPage: {
    heroTitle: "What we build for your business",
    heroDesc:
      "Business software, websites, web apps, mobile apps and smart automation. Every project starts with your problem and a clear plan.",
    sectionEyebrow: "Services",
    sectionTitle: "Services offered by Tech Navira",
    sectionSubtitle:
      "Choose the closest fit. If you are not sure, tell us the problem and we will suggest the right option.",
    items: [
      {
        title: "Business Software Development",
        description:
          "Billing, stock, customer records and reports in one place. Built around the way your team already works.",
      },
      {
        title: "Website Development",
        description:
          "A fast, clear website that works on every screen and turns visitors into enquiries.",
      },
      {
        title: "Web Application Development",
        description:
          "A secure web app for bookings, orders, dashboards or your team's daily work.",
      },
      {
        title: "Mobile Application Development",
        description:
          "A simple mobile app for your team or customers, built for Android and iOS.",
      },
      {
        title: "Smart Automation",
        description:
          "We connect your existing tools so information moves on its own and follow-ups are not missed.",
      },
    ],
    note: "Every service is scoped around your requirements. We do not quote a price before understanding the work.",
    cta: {
      title: "Have a different need?",
      desc: "If none of these match your requirement, tell us what you are trying to build.",
      button: "Talk to us",
    },
  },
  aboutPage: {
    heroTitle: "About Tech Navira",
    heroDesc: "We build practical technology for businesses, startups and institutions — and explain it in language anyone can understand.",
    intro: {
      title: "Why we started",
      paragraphs: [
        "Tech Navira started because useful ideas often get stuck between spreadsheets, generic tools and confusing quotes. We wanted a simpler path: understand the real problem, build something practical and explain every step clearly.",
      ],
    },
    mission: { title: "Our mission", desc: "Turn everyday business problems into reliable tools people can actually use." },
    vision: { title: "Our vision", desc: "Be a technology partner people trust for honest advice and work that holds up in the real world." },
    philosophy: {
      title: "How we work",
      subtitle: "A few commitments that guide every project.",
      items: [
        { title: "Start with the problem", desc: "We ask why before deciding what to build." },
        { title: "Keep it clear", desc: "A good tool should be easy to explain to the people using it." },
        { title: "Build in the open", desc: "You see progress, decisions and trade-offs as we go." },
      ],
    },
    practices: {
      title: "What we focus on",
      subtitle: "The skills behind our work.",
      items: [
        { title: "Business software", desc: "Tools for billing, records and daily operations." },
        { title: "Websites & apps", desc: "Clear screens and easy flows on every device." },
        { title: "Smart automation", desc: "Save time on repeat work and keep daily tasks moving." },
      ],
    },
    cta: { title: "Let's talk about your idea", desc: "Tell us what you want to build and we will tell you honestly how we can help.", button: "Discuss Your Project" },
  },
  contactPage: {
    heroTitle: "Let's discuss your project",
    heroDesc: "Tell us what is taking too much time or causing problems. We will read your enquiry and suggest a clear next step.",
    direct: {
      title: "Talk to us directly",
      whatsapp: "WhatsApp is usually the fastest way to reach us.",
      email: "Email",
      note: "For a faster reply, include a short description of your project when you message us.",
    },
    form: {
      title: "Project enquiry",
      name: "Full name",
      namePlaceholder: "Your name",
      email: "Email address",
      emailPlaceholder: "you@example.com",
      whatsapp: "WhatsApp number (optional)",
      whatsappPlaceholder: "Include country code, e.g. +91...",
      company: "Company / institution (optional)",
      companyPlaceholder: "Organisation name",
      service: "What do you need?",
      description: "Tell us about your project",
      descriptionPlaceholder: "What are you trying to build or improve?",
      budget: "Estimated budget (optional)",
      budgets: [
        { value: "", label: "Prefer to discuss" },
        { value: "small", label: "Small project" },
        { value: "medium", label: "Medium project" },
        { value: "large", label: "Larger project" },
      ],
      services: [
        { value: "billing", label: "Business software" },
        { value: "web", label: "Website" },
        { value: "webapp", label: "Web application" },
        { value: "mobile", label: "Mobile application" },
        { value: "ai", label: "Smart automation" },
        { value: "other", label: "Something else" },
      ],
      submit: "Send enquiry",
      submitting: "Preparing Your Enquiry...",
      whatsappOpened:
        "WhatsApp has opened in a new tab with your enquiry details. Press Send there to deliver your message.",
      whatsappBlocked:
        "Your enquiry is saved, but WhatsApp did not open automatically. Tap the button below to open it, then press Send.",
      openWhatsapp: "Open WhatsApp",
      successTitle: "Enquiry received",
      successBody:
        "Thank you for contacting Tech Navira. Your enquiry has been received successfully. Our team will review your requirements and get back to you soon.",
      errorTitle: "We could not send that",
      errorBody: "Please check the highlighted fields or try again.",
      deliveryError:
        "We could not deliver your enquiry right now. Please try again in a moment, or contact us by email or WhatsApp.",
      unavailable:
        "Online enquiries are not connected right now. Please email us or message us on WhatsApp so we do not miss your requirement.",
      spam: "This submission could not be accepted. Please try again from the enquiry form.",
      rateLimited:
        "Too many enquiries were submitted from this email address. Please wait a few minutes and try again.",
      validation: {
        name: "Enter your name (2–100 characters).",
        email: "Enter a valid email address.",
        whatsapp: "Enter a valid WhatsApp number with country code.",
        company: "Keep the company or institution name under 150 characters.",
        service: "Select a valid option.",
        budget: "Select a valid budget option.",
        description: "Add at least 10 characters about your project.",
        generic: "Please fix the highlighted fields before submitting.",
        network: "Could not reach the server. Check your connection and try again, or contact us by email or WhatsApp.",
      },
      footnote: "We use your details only to respond to this enquiry.",
      quoteNote: "Asking for a quote? Tell us the scope and we will reply with questions before any price.",
    },
    quote: {
      title: "How quotations work",
      desc: "We discuss scope before pricing. Timeline depends on complexity, and support terms are agreed separately.",
      cta: "Request a Quote",
    },
  },
  footer: {
    intro: "A technology company building practical tools for businesses, startups and institutions.",
    servicesTitle: "Services",
    navTitle: "Navigate",
    contactTitle: "Contact",
    legalTitle: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms and Conditions",
    rights: "All rights reserved.",
  },
  legal: {
    privacyTitle: "Privacy Policy",
    privacyIntro: "How Tech Navira handles the information you share through this website.",
    termsTitle: "Terms and Conditions",
    termsIntro: "The basic rules for using the Tech Navira website.",
    updatedLabel: "Last updated",
    updated: "December 2026",
    back: "Back to home",
    privacySections: [
      {
        title: "Information you share",
        paragraphs: [
          "When you submit the enquiry form, you may share your name, email address, optional WhatsApp number and company name, the service you are interested in, an optional budget range and a description of your project.",
          "We use this information only to understand your requirement, reply to your enquiry and prepare a quotation if you ask for one. We do not sell it or use it for unrelated marketing.",
        ],
      },
      {
        title: "How it is stored",
        paragraphs: [
          "Enquiries submitted through the form are stored securely in our Supabase database and can only be viewed or managed by authorized Tech Navira administrators. The website is hosted on Vercel, and standard server logs such as IP address, request details and browser information may be kept briefly for security and abuse prevention.",
        ],
      },
      {
        title: "Cookies and local storage",
        paragraphs: [
          "We store only your language choice (English or Hindi) in a cookie and browser local storage so the site remembers your preference. We do not use advertising or analytics cookies.",
        ],
      },
      {
        title: "Third-party links",
        paragraphs: [
          "Buttons on this site open WhatsApp or your email app. Those services have their own privacy policies, and we are not responsible for how they handle your information.",
        ],
      },
      {
        title: "Your choices",
        paragraphs: [
          "You can ask us to access, correct or delete the enquiry information you sent by emailing technavira@gmail.com.",
        ],
      },
      {
        title: "Updates",
        paragraphs: [
          "We may update this policy as the website or our services change. The latest version will always be available on this page.",
        ],
      },
    ],
    termsSections: [
      {
        title: "Using this website",
        paragraphs: [
          "By using the Tech Navira website, you agree to these terms. If you do not agree, please do not use the site.",
        ],
      },
      {
        title: "What this website offers",
        paragraphs: [
          "This website describes our software development services and lets you send an enquiry. The content is for general information only and is not a binding offer or contract.",
        ],
      },
      {
        title: "Enquiries and quotations",
        paragraphs: [
          "Submitting the enquiry form does not create a contract. Project scope, timeline, price and support terms are agreed separately and in writing before work begins.",
        ],
      },
      {
        title: "Acceptable use",
        paragraphs: [
          "Do not misuse the website, attempt to disrupt it, submit false enquiries or use the enquiry form for spam or unlawful content.",
        ],
      },
      {
        title: "Intellectual property",
        paragraphs: [
          "The Tech Navira name, logo, text, illustrations and website design belong to Tech Navira unless stated otherwise. Please do not copy or reuse them without permission.",
        ],
      },
      {
        title: "Third-party services",
        paragraphs: [
          "Links to WhatsApp, email or other third-party services are provided for convenience. We do not control their content or availability.",
        ],
      },
      {
        title: "Limitation of liability",
        paragraphs: [
          "We aim to keep the information here accurate and the site available, but we do not guarantee that it will always be error-free or uninterrupted. To the extent permitted by law, Tech Navira is not liable for indirect or consequential loss arising from use of this website.",
        ],
      },
      {
        title: "Changes and governing law",
        paragraphs: [
          "We may update these terms or the website at any time. These terms are governed by the laws of India.",
        ],
      },
      {
        title: "Contact",
        paragraphs: [
          "Questions about these terms or this website? Email us at technavira@gmail.com.",
        ],
      },
    ],
  },
  notFound: {
    eyebrow: "404",
    title: "We couldn't find that page",
    desc: "The page may have moved or never existed. Let's get you back to something useful.",
    cta: "Go to homepage",
  },
  error: {
    eyebrow: "Error",
    title: "Something went wrong",
    desc: "An unexpected error occurred. Please try again or contact us if it keeps happening.",
    cta: "Try again",
  },
  metadata: {
    home: {
      title: "Tech Navira — Practical technology for business",
      description: "Tech Navira builds business software, websites, web and mobile apps, and smart automation that make work simpler for small businesses, startups and institutions.",
    },
    services: {
      title: "Our Services",
      description: "Business software, websites, web and mobile apps, and smart automation — explained in plain language.",
    },
    products: {
      title: "What We Build",
      description: "Business software, website development, web and mobile apps, and smart automation from Tech Navira.",
    },
    about: {
      title: "About Us",
      description: "Meet Tech Navira: a new technology company focused on practical, clearly explained work.",
    },
    contact: {
      title: "Contact",
      description: "Discuss a project or request a quote from Tech Navira.",
    },
    privacy: { title: "Privacy Policy", description: "Privacy policy information for Tech Navira." },
    terms: { title: "Terms and Conditions", description: "Terms and conditions for the Tech Navira website." },
  },
};

export type Dictionary = typeof en;
