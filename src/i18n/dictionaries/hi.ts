import type { Dictionary } from "./en";

export const hi: Dictionary = {
  meta: {
    siteName: "Tech Navira",
    tagline: "बढ़ते businesses के लिए practical technology",
  },
  nav: {
    home: "Home",
    services: "Services",
    products: "Products",
    about: "About Us",
    contact: "संपर्क करें",
    cta: "अपना Project Discuss करें",
    language: "भाषा",
    primary: "Main navigation",
    mobile: "Mobile navigation",
    openMenu: "Menu खोलें",
    closeMenu: "Menu बंद करें",
    skip: "Content पर जाएँ",
    servicesMenu: "Services देखें",
  },
  languagePrompt: {
    title: "अपनी भाषा चुनें",
    subtitle: "English या हिन्दी चुनें — 5 सेकंड में बंद हो जाएगा।",
  },
  common: {
    discuss: "अपना Project Discuss करें",
    requestQuote: "Quote माँगें",
    whatsapp: "WhatsApp पर बात करें",
    illustrative: "Sample interface",
    illustrativeDisclaimer: "* Illustrative interface — not an actual product",
  },
  home: {
    hero: {
      title: "Technology जो business को आसान बनाए।",
      description:
        "हम ऐसे tools बनाते हैं जिनसे bills जल्दी भेजें, stock का हिसाब रखें, repeat होने वाला काम कम करें और business पर control रखें। सीधी भाषा में समझाया गया, आपके काम के हिसाब से बनाया गया।",
      primary: "देखें हम क्या करते हैं",
      secondary: "हमसे बात करें",
      visualCaption: "आपके business में क्या बदलता है",
      points: [
        { title: "कम paperwork", desc: "Files और forms में कम समय, customers पर ज़्यादा।" },
        { title: "साफ़ जवाब", desc: "पैसा, stock और orders की स्थिति एक नज़र में।" },
        { title: "आपके लिए बना", desc: "Tools आपके काम के हिसाब से, उल्टा नहीं।" },
      ],
    },
    services: {
      eyebrow: "हम क्या करते हैं",
      title: "तीन तरीके जिनसे हम मदद करते हैं",
      subtitle: "हर service आपकी problem से शुरू होती है और काम आसान होने पर खत्म।",
      items: [
        {
          title: "Business Software",
          description:
            "Bills, records और reports अलग-अलग notebooks और spreadsheets में रहते हैं। हम billing, customer records और daily reports के लिए एक आसान tool बनाते हैं।",
          visual: "billing",
        },
        {
          title: "Websites & Apps",
          description:
            "Customers आपको ढूँढ नहीं पाते, या website phone पर ठीक से नहीं चलती। हम एक साफ़, तेज़ website या app बनाते हैं जो हर screen पर चलता है।",
          visual: "web",
        },
        {
          title: "Smart Automation",
          description:
            "Team रोज़ वही details एक tool से दूसरे tool में copy करती है। हम आपके tools जोड़ते हैं ताकि जानकारी अपने आप आगे बढ़े।",
          visual: "automation",
        },
      ],
      cta: "सभी Services देखें",
    },
    why: {
      eyebrow: "Tech Navira क्यों",
      title: "एक partner जिसके साथ काम करना आसान है",
      subtitle: "सीधी बात, practical काम और कोई छिपी बात नहीं।",
      items: [
        { title: "हम आपकी problem से शुरू करते हैं", desc: "कोई fixed package नहीं। पहले पूछते हैं कि क्या रोक रहा है, फिर बनाते हैं।" },
        { title: "हमेशा सीधी भाषा", desc: "आपको पता रहता है क्या हो रहा है, आगे क्या है और आप क्या approve कर रहे हैं।" },
        { title: "Practical और support के साथ", desc: "आज काम आए, कल बढ़े, और support की बातें पहले से तय।" },
      ],
    },
    process: {
      eyebrow: "हम कैसे काम करते हैं",
      title: "पाँच साफ़ steps",
      subtitle: "आपको हमेशा पता रहता है क्या हो रहा है, आगे क्या है और आप क्या approve कर रहे हैं।",
      steps: [
        { title: "Problem बताइए", desc: "हम सुनते हैं और तय करते हैं कि क्या ठीक करना है।" },
        { title: "Plan देखिए", desc: "बनाने से पहले screens और steps आपको दिखाते हैं।" },
        { title: "Step by step बनाते हैं", desc: "नियमित updates और आपके feedback के साथ।" },
        { title: "Test करते हैं", desc: "असली devices पर test करते हैं और जो गलती मिले ठीक करते हैं।" },
        { title: "Launch और Support", desc: "साफ़ handover और तय support।" },
      ],
    },
    industries: {
      eyebrow: "हम किनके साथ काम कर सकते हैं",
      title: "Businesses जिनकी हम मदद कर सकते हैं",
      subtitle: "ये वो organisations हैं जिनके लिए हम तैयार हैं — मौजूदा clients नहीं।",
      items: [
        { title: "छोटे businesses", desc: "Spreadsheets और repeat होने वाले काम की जगह आसान tools।" },
        { title: "Startups", desc: "पहला काम करने वाला product बनाकर idea परखिए।" },
        { title: "Schools और colleges", desc: "Students, staff और पढ़ाई से जुड़े काम संभालें।" },
        { title: "Shops और online stores", desc: "Orders, customers और stock एक नज़र में।" },
        { title: "Service businesses", desc: "Bookings, customers और रोज़ के काम।" },
        { title: "Workshops और factories", desc: "Production, stock और daily records एक आसान view में।" },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "आम सवाल",
      subtitle: "सीधे जवाब, आसान भाषा में।",
      items: [
        { q: "Tech Navira मेरे business के लिए क्या बना सकती है?", a: "Business Software, Websites & Apps और Smart Automation. हम पहले आपकी problem समझते हैं, कोई fixed package नहीं देते।" },
        { q: "इसकी कीमत कितनी होगी?", a: "यह आपकी ज़रूरत पर निर्भर करता है। पहले काम पर बात होती है, फिर quote देते हैं। Support की बातें अलग से तय होती हैं।" },
        { q: "कितना समय लगेगा?", a: "यह project के size पर निर्भर करता है। बनाने से पहले और बनते समय आपको साफ़ plan और नियमित updates मिलते हैं।" },
        { q: "क्या आप छोटे businesses और startups के साथ काम करते हैं?", a: "हाँ। हम एक practical tool से शुरू कर सकते हैं जो एक साफ़ problem हल करे, फिर आगे बढ़ सकते हैं।" },
        { q: "शुरुआत कैसे करूँ?", a: "यहाँ form भरें या WhatsApp पर message करें। बताइए कि क्या रोक रहा है; हम अगला step सुझाएँगे।" },
      ],
    },
    final: {
      title: "कोई ऐसी problem है जो हम हल कर सकें?",
      description: "बताइए कि आपके business को क्या रोक रहा है। हम आसान भाषा में अगला practical step सुझाएँगे।",
      cta: "हमसे बात करें",
    },
  },
  servicesPage: {
    heroTitle: "असली business problems के लिए आसान tools",
    heroDesc: "बताइए किस काम में ज़्यादा समय लगता है या गलतियाँ होती हैं। हम आपके काम के हिसाब से tool बनाएँगे और हर step साफ़ समझाएँगे।",
    cta: "हमसे बात करें",
    sectionTitle: "हम आपके लिए क्या बना सकते हैं",
    sectionSubtitle: "तीन services, एक तरीका: problem समझें, tool बनाएँ, काम आसान करें।",
    categories: [
      {
        title: "Business Software",
        description:
          "Billing, stock, customer records और daily reports — सब एक आसान tool में। Team वही details notebooks और spreadsheets में दोबारा नहीं लिखती।",
        visual: "billing",
      },
      {
        title: "Websites & Apps",
        description:
          "एक साफ़, तेज़ website या app जो phone पर ठीक चले। Customers आसानी से समझते हैं कि आप क्या देते हैं और enquiry भेजते हैं।",
        visual: "web",
      },
      {
        title: "Smart Automation",
        description:
          "हम आपके मौजूदा tools को जोड़ते हैं ताकि जानकारी अपने आप आगे बढ़े। Enquiries, reminders और follow-ups कहीं छूटें नहीं।",
        visual: "automation",
      },
    ],
    beforeAfter: {
      eyebrow: "क्या बदलता है",
      title: "रोज़ की उलझन से साफ़ flow तक",
      beforeTitle: "पहले",
      before: [
        "आँकड़े notebooks और files में बिखरे",
        "जवाब ढूँढना और वही details दोबारा लिखना",
        "Problem तब पता चलती जब हो जाए",
      ],
      afterTitle: "अब",
      after: [
        "Bills, stock और customers एक जगह",
        "जानकारी बिना copy-paste आगे बढ़ती है",
        "ज़रूरत पर alerts और reports",
      ],
    },
    quote: {
      title: "साफ़ quote, बिना अंदाज़े के",
      desc: "हम fixed prices नहीं छापते क्योंकि हर project अलग होता है। पहले scope पर बात होती है, quote उसी बातचीत के बाद आता है।",
      points: [
        "Price आपकी असली ज़रूरतों पर निर्भर करता है।",
        "Timeline complexity और scope पर निर्भर करती है।",
        "Maintenance और support अलग से तय होते हैं।",
        "काम शुरू होने से पहले आपको पता होता है कि क्या शामिल है।",
      ],
      cta: "Quote माँगें",
    },
  },
  productsPage: {
    heroTitle: "हम आपके business के लिए क्या बनाते हैं",
    heroDesc:
      "Business Software, Websites, Web Apps, Mobile Apps और Smart Automation. हर project आपकी problem और एक साफ़ plan से शुरू होता है।",
    sectionEyebrow: "Services",
    sectionTitle: "Tech Navira की Services",
    sectionSubtitle:
      "जो सबसे करीब लगे उसे चुनें। अगर तय नहीं है, तो अपनी problem बताइए — हम सही option सुझाएँगे।",
    items: [
      {
        title: "Business Software Development",
        description:
          "Billing, stock, customer records और reports एक जगह। आपकी team जैसे काम करती है, उसी हिसाब से बना।",
      },
      {
        title: "Website Development",
        description:
          "एक तेज़, साफ़ website जो हर screen पर चले और visitors को enquiries में बदले।",
      },
      {
        title: "Web Application Development",
        description:
          "Bookings, orders, dashboard या team के daily काम के लिए secure web app।",
      },
      {
        title: "Mobile Application Development",
        description:
          "आपकी team या customers के लिए आसान mobile app, Android और iOS पर।",
      },
      {
        title: "Smart Automation",
        description:
          "हम आपके tools जोड़ते हैं ताकि जानकारी अपने आप चले और follow-ups न छूटें।",
      },
    ],
    note: "हर service आपकी ज़रूरत के हिसाब से तय होती है। काम समझे बिना हम कोई price नहीं बताते।",
    cta: {
      title: "कुछ और चाहिए?",
      desc: "अगर ऊपर वाली services आपकी ज़रूरत से मेल नहीं खातीं, तो बताइए कि आप क्या बनाना चाहते हैं।",
      button: "हमसे बात करें",
    },
  },
  aboutPage: {
    heroTitle: "Tech Navira के बारे में",
    heroDesc: "हम businesses, startups और institutions के लिए practical technology बनाते हैं — और उसे ऐसी भाषा में समझाते हैं जो हर कोई समझ सके।",
    intro: {
      title: "हमने शुरुआत क्यों की",
      paragraphs: [
        "Tech Navira इसलिए शुरू हुई क्योंकि अच्छे ideas अक्सर spreadsheets, आम tools और उलझे quotes के बीच अटक जाते हैं। हम एक आसान रास्ता चाहते थे: असली problem समझें, काम का tool बनाएँ और हर step साफ़ समझाएँ।",
      ],
    },
    mission: { title: "हमारा Mission", desc: "रोज़ के business problems को ऐसे reliable tools में बदलना जिन्हें लोग सच में इस्तेमाल कर सकें।" },
    vision: { title: "हमारा Vision", desc: "ऐसा technology partner बनना जिस पर लोग भरोसा करें — ईमानदार सलाह और असली दुनिया में टिकने वाले काम के लिए।" },
    philosophy: {
      title: "हम कैसे काम करते हैं",
      subtitle: "कुछ बातें जो हर project में follow होती हैं।",
      items: [
        { title: "Problem से शुरुआत", desc: "क्या बनाना है, यह तय करने से पहले हम पूछते हैं क्यों बनाना है।" },
        { title: "साफ़ रखें", desc: "अच्छा tool वो है जिसे इस्तेमाल करने वाले आसानी से समझ सकें।" },
        { title: "खुलकर बनाएँ", desc: "Progress, decisions और trade-offs आपके सामने रहते हैं।" },
      ],
    },
    practices: {
      title: "हमारा focus",
      subtitle: "हमारे काम के skills.",
      items: [
        { title: "Business Software", desc: "Billing, records और daily operations के tools।" },
        { title: "Websites & Apps", desc: "हर device पर साफ़ screens और आसान flows।" },
        { title: "Smart Automation", desc: "Repeat होने वाले काम में समय बचाएँ।" },
      ],
    },
    cta: { title: "अपने idea पर बात करें", desc: "बताइए क्या बनाना है, हम ईमानदारी से बताएँगे कि कैसे मदद कर सकते हैं।", button: "अपना Project Discuss करें" },
  },
  contactPage: {
    heroTitle: "अपने project पर बात करें",
    heroDesc: "बताइए किस काम में ज़्यादा समय लगता है या दिक्कत होती है। हम आपकी enquiry पढ़ेंगे और साफ़ अगला step बताएँगे।",
    direct: {
      title: "सीधे बात करें",
      whatsapp: "WhatsApp हम तक पहुँचने का सबसे तेज़ तरीका है।",
      email: "Email",
      note: "तेज़ जवाब के लिए message में अपने project के बारे में छोटा description लिखें।",
    },
    form: {
      title: "Project enquiry",
      name: "पूरा नाम",
      namePlaceholder: "आपका नाम",
      email: "Email address",
      emailPlaceholder: "you@example.com",
      whatsapp: "WhatsApp number (optional)",
      whatsappPlaceholder: "Country code के साथ, जैसे +91...",
      company: "Company / Institution (optional)",
      companyPlaceholder: "Organisation का नाम",
      service: "आपको क्या चाहिए?",
      description: "अपने project के बारे में बताइए",
      descriptionPlaceholder: "आप क्या बनाना या बेहतर करना चाहते हैं?",
      budget: "Estimated budget (optional)",
      budgets: [
        { value: "", label: "पहले discuss करना चाहेंगे" },
        { value: "small", label: "छोटा project" },
        { value: "medium", label: "Medium project" },
        { value: "large", label: "बड़ा project" },
      ],
      services: [
        { value: "billing", label: "Business Software" },
        { value: "web", label: "Website" },
        { value: "webapp", label: "Web Application" },
        { value: "mobile", label: "Mobile Application" },
        { value: "ai", label: "Smart Automation" },
        { value: "other", label: "कुछ और" },
      ],
      submit: "Enquiry भेजें",
      submitting: "आपकी Enquiry तैयार हो रही है...",
      whatsappOpened:
        "WhatsApp नए tab में खुल गया है और आपकी enquiry details भरी हैं। Message भेजने के लिए वहाँ Send दबाएँ।",
      whatsappBlocked:
        "आपकी enquiry save हो गई है, लेकिन WhatsApp अपने आप नहीं खुला। नीचे button दबाकर उसे खोलें और Send दबाएँ।",
      openWhatsapp: "WhatsApp खोलें",
      successTitle: "Enquiry मिल गई",
      successBody:
        "Thank you for contacting Tech Navira. Your enquiry has been received successfully. Our team will review your requirements and get back to you soon.",
      errorTitle: "Enquiry नहीं भेज पाए",
      errorBody: "कृपया highlighted fields check करें या दोबारा try करें।",
      deliveryError:
        "अभी आपकी enquiry deliver नहीं हो पाई। कृपया थोड़ी देर बाद दोबारा try करें, या हमें email या WhatsApp पर message करें।",
      unavailable:
        "Online enquiry अभी connected नहीं है। कृपया हमें email करें या WhatsApp पर message करें ताकि आपकी requirement छूटे नहीं।",
      spam: "यह submission accept नहीं हो सकी। कृपया enquiry form से दोबारा try करें।",
      rateLimited:
        "इस email address से बहुत ज़्यादा enquiries भेजी गई हैं। कृपया कुछ मिनट रुककर दोबारा try करें।",
      validation: {
        name: "अपना नाम लिखें (2–100 characters)।",
        email: "सही Email address लिखें।",
        whatsapp: "Country code के साथ सही WhatsApp number लिखें।",
        company: "Company या institution का नाम 150 characters से कम रखें।",
        service: "सही option चुनें।",
        budget: "सही budget option चुनें।",
        description: "अपने project के बारे में कम से कम 10 characters लिखें।",
        generic: "भेजने से पहले highlighted fields ठीक करें।",
        network: "Server से connect नहीं हो पाया। Connection check करके दोबारा try करें, या हमें email या WhatsApp पर message करें।",
      },
      footnote: "आपकी details सिर्फ इस enquiry का जवाब देने के लिए इस्तेमाल होती हैं।",
      quoteNote: "Quote चाहिए? Scope बताइए; price से पहले हम कुछ सवाल पूछेंगे।",
    },
    quote: {
      title: "Quote कैसे काम करता है",
      desc: "Price से पहले scope पर बात होती है। Timeline complexity पर निर्भर है और support की बातें अलग से तय होती हैं।",
      cta: "Quote माँगें",
    },
  },
  footer: {
    intro: "एक technology company जो businesses, startups और institutions के लिए practical tools बनाती है।",
    servicesTitle: "Services",
    navTitle: "Navigate",
    contactTitle: "Contact",
    legalTitle: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms and Conditions",
    rights: "सर्वाधिकार सुरक्षित।",
  },
  legal: {
    privacyTitle: "Privacy Policy",
    privacyIntro: "इस website के ज़रिए आप जो जानकारी देते हैं, Tech Navira उसका कैसे इस्तेमाल करती है।",
    termsTitle: "Terms and Conditions",
    termsIntro: "Tech Navira website इस्तेमाल करने के आसान नियम।",
    updatedLabel: "आखिरी update",
    updated: "दिसंबर 2026",
    back: "Home पर वापस",
    privacySections: [
      {
        title: "आप कौन-सी जानकारी देते हैं",
        paragraphs: [
          "Enquiry form भरते समय आप अपना नाम, email address, WhatsApp number (optional) और company का नाम, जिस service में दिलचस्पी है, budget (optional) और project का description दे सकते हैं।",
          "हम इस जानकारी का इस्तेमाल सिर्फ आपकी requirement समझने, जवाब देने और quote तैयार करने के लिए करते हैं। हम इसे बेचते नहीं और बिना ज़रूरत marketing में इस्तेमाल नहीं करते।",
        ],
      },
      {
        title: "जानकारी कहाँ जाती है",
        paragraphs: [
          "Form से भेजी गई enquiries हमारे Supabase database में सुरक्षित रखी जाती हैं और उन्हें सिर्फ authorized Tech Navira administrators ही देख या manage कर सकते हैं। Website Vercel पर host है; security और spam रोकने के लिए server logs (जैसे IP address और request details) कुछ समय के लिए रखे जा सकते हैं।",
        ],
      },
      {
        title: "Cookies और local storage",
        paragraphs: [
          "हम सिर्फ आपकी भाषा (English या Hindi) को cookie और browser local storage में save करते हैं ताकि आपकी choice याद रहे। हम advertising या analytics cookies नहीं लगाते।",
        ],
      },
      {
        title: "दूसरे links",
        paragraphs: [
          "इस site के buttons WhatsApp या email app खोलते हैं। उन services की अपनी privacy policy होती है, उनकी जानकारी के लिए हम ज़िम्मेदार नहीं हैं।",
        ],
      },
      {
        title: "आपकी choice",
        paragraphs: [
          "आप हमें technavira@gmail.com पर email करके कह सकते हैं कि आपकी भेजी गई enquiry की जानकारी देखनी है, ठीक करवानी है या हटवानी है।",
        ],
      },
      {
        title: "बदलाव",
        paragraphs: [
          "Website या services बदलने पर हम यह policy update कर सकते हैं। नया version हमेशा इसी page पर मिलेगा।",
        ],
      },
    ],
    termsSections: [
      {
        title: "Website का इस्तेमाल",
        paragraphs: [
          "Tech Navira website इस्तेमाल करने का मतलब है कि आप इन terms से सहमत हैं। अगर सहमत नहीं हैं, तो कृपया site इस्तेमाल न करें।",
        ],
      },
      {
        title: "Website पर क्या है",
        paragraphs: [
          "यह website हमारी Software Development services के बारे में बताती है और enquiry भेजने देती है। यहाँ की जानकारी सिर्फ general information के लिए है, यह कोई binding offer या contract नहीं है।",
        ],
      },
      {
        title: "Enquiry और quotation",
        paragraphs: [
          "Enquiry form भेजने से कोई contract नहीं बनता। Project का scope, timeline, price और support terms काम शुरू होने से पहले अलग से और लिखित में तय होते हैं।",
        ],
      },
      {
        title: "सही इस्तेमाल",
        paragraphs: [
          "Website का गलत इस्तेमाल न करें, उसे disrupt करने की कोशिश न करें, झूठी enquiry न भेजें और form का इस्तेमाल spam या गैर-कानूनी content के लिए न करें।",
        ],
      },
      {
        title: "Intellectual property",
        paragraphs: [
          "Tech Navira का नाम, logo, text, illustrations और website design, जब तक अलग से न कहा गया हो, Tech Navira के हैं। Permission के बिना इन्हें copy या reuse न करें।",
        ],
      },
      {
        title: "दूसरी services",
        paragraphs: [
          "WhatsApp, email या दूसरी third-party services के links सुविधा के लिए दिए गए हैं। उनके content या availability पर हमारा control नहीं है।",
        ],
      },
      {
        title: "ज़िम्मेदारी की सीमा",
        paragraphs: [
          "हम कोशिश करते हैं कि यहाँ की जानकारी सही रहे और site चलती रहे, लेकिन यह guarantee नहीं है कि site हमेशा error-free या बिना रुकावट चलेगी। कानून जितनी अनुमति देता है, उतनी सीमा तक Tech Navira इस website के इस्तेमाल से होने वाले indirect या consequential loss के लिए ज़िम्मेदार नहीं है।",
        ],
      },
      {
        title: "बदलाव और कानून",
        paragraphs: [
          "हम ये terms या website कभी भी update कर सकते हैं। ये terms India के कानूनों के हिसाब से हैं।",
        ],
      },
      {
        title: "संपर्क करें",
        paragraphs: [
          "इन terms या website के बारे में सवाल हैं? हमें technavira@gmail.com पर email करें।",
        ],
      },
    ],
  },
  notFound: {
    eyebrow: "404",
    title: "यह page नहीं मिला",
    desc: "Page हट गया होगा या कभी था ही नहीं। चलिए आपको काम की जगह ले चलते हैं।",
    cta: "Homepage पर जाएँ",
  },
  error: {
    eyebrow: "Error",
    title: "कुछ गलत हो गया",
    desc: "एक unexpected error आई है। कृपया दोबारा try करें या बार-बार हो तो हमसे संपर्क करें।",
    cta: "दोबारा try करें",
  },
  metadata: {
    home: {
      title: "Tech Navira — Business के लिए Practical Technology",
      description: "Tech Navira businesses, startups और institutions के लिए Business Software, Websites, Web Apps, Mobile Apps और Smart Automation बनाती है।",
    },
    services: {
      title: "हमारी Services",
      description: "Business Software, Websites, Web and Mobile Apps और Smart Automation — आसान भाषा में।",
    },
    products: {
      title: "हम क्या बनाते हैं",
      description: "Tech Navira की services: Business Software, Website, Web Application, Mobile Application और Smart Automation.",
    },
    about: {
      title: "About Us",
      description: "Tech Navira से मिलिए: practical और साफ़ समझाए गए काम पर focus करने वाली एक नई technology company।",
    },
    contact: {
      title: "संपर्क करें",
      description: "Tech Navira से project पर बात करें या quote माँगें।",
    },
    privacy: { title: "Privacy Policy", description: "Tech Navira की privacy policy की जानकारी।" },
    terms: { title: "Terms and Conditions", description: "Tech Navira website के terms and conditions।" },
  },
};
