import type { Lang } from "@/data/banijjo-data";

export type ServiceCategoryFilter =
  | "all"
  | "web-portfolio"
  | "custom-system"
  | "crm-erp";

export interface CustomServiceItem {
  id: string;
  number: string;
  category: Exclude<ServiceCategoryFilter, "all">;
  categoryLabel: { bn: string; en: string };
  title: { bn: string; en: string };
  summary: { bn: string; en: string };
  detailParagraph: { bn: string; en: string };
  deliverables: { bn: string; en: string };
  featurePoints: { bn: string[]; en: string[] };
  idealFor: { bn: string[]; en: string[] };
  timeline: { bn: string; en: string };
  techStack: string;
  imageUrl: string;
  windowLabel: string;
  liveReferenceUrl?: string;
  liveReferenceText?: string;
}

export const CUSTOM_ENGINEERING_SERVICES: CustomServiceItem[] = [
  {
    id: "website-development",
    number: "01",
    category: "web-portfolio",
    categoryLabel: {
      bn: "বিজনেস ও ব্র্যান্ড ওয়েবসাইট",
      en: "Business & Brand Website",
    },
    title: {
      bn: "ওয়েবসাইট ডেভেলপমেন্ট",
      en: "Website Development",
    },
    summary: {
      bn: "আপনার ব্যবসা বা প্রতিষ্ঠানের জন্য দ্রুতগতির, পরিচ্ছন্ন এবং সহজে ব্যবহারযোগ্য আধুনিক ওয়েবসাইট।",
      en: "Fast, clear websites built around your business goals and mobile visitors.",
    },
    detailParagraph: {
      bn: "ফেসবুক পেজ বা সাধারণ টেমপ্লেটের বাইরে আপনার ব্র্যান্ডের নিজস্ব পরিচয় তৈরির জন্য আমরা দ্রুতগতির ওয়েবসাইট নির্মাণ করি। এটি মোবাইল থেকে এক সেকেন্ডের কম সময়ে খুলে যায়, গুগলে সহজে র‍্যাংক করে এবং ভিজিটররা সরাসরি কল, WhatsApp বা ফর্মের মাধ্যমে যোগাযোগ করতে পারেন।",
      en: "Give your business a fast, credible home on your own domain. Every site is engineered for rapid mobile loading, clean search engine indexing, and direct WhatsApp or form inquiries without plugin bloat.",
    },
    deliverables: {
      bn: "রেসপনসিভ পেজ · গুগল এসইও কাঠামো · সহজ কনটেন্ট আপডেট",
      en: "Responsive layout · Search ready structure · Simple updates",
    },
    featurePoints: {
      bn: [
        "মোবাইল, ট্যাব ও ডেস্কটপে নিখুঁত রেসপনসিভ লেআউট।",
        "সহজ অ্যাডমিন প্যানেল থেকে লেখা, ছবি ও সার্ভিস আপডেট করার সুবিধা।",
        "অন পেজ এসইও, সোশ্যাল প্রিভিউ কার্ড, সাইটম্যাপ ও গুগল ইনডেক্সিং প্রস্তুত কাঠামো।",
        "সরাসরি WhatsApp চ্যাট, কল বাটন এবং ইনকোয়ারি ফর্ম ইন্টিগ্রেশন।",
      ],
      en: [
        "Responsive layout tuned for mobile, tablet, and desktop visitors.",
        "Clean content management panel to update text, photos, and pages.",
        "On page SEO, social preview cards, XML sitemap, and schema markup.",
        "Direct WhatsApp chat, click to call buttons, and lead capture forms.",
      ],
    },
    idealFor: {
      bn: ["রিটেইল ও ট্রেডিং বিজনেস", "সার্ভিস কোম্পানি", "রেস্টুরেন্ট ও হসপিটালিটি", "লোকাল ব্র্যান্ড"],
      en: ["Service businesses", "Retail & trading", "Hospitality", "Growing brands"],
    },
    timeline: {
      bn: "৫ থেকে ৭ কর্মদিবস",
      en: "5 to 7 business days",
    },
    techStack: "Next.js 15 · TypeScript · Tailwind CSS",
    imageUrl: "/portfolio/nexaamart-website.jpg",
    windowLabel: "nexaamartbd.com | Live Client Store & Web",
    liveReferenceUrl: "https://nexaamartbd.com/",
    liveReferenceText: "nexaamartbd.com",
  },
  {
    id: "personal-portfolio",
    number: "02",
    category: "web-portfolio",
    categoryLabel: {
      bn: "প্রফেশনাল পার্সোনাল ব্র্যান্ডিং",
      en: "Personal Brand & Profile",
    },
    title: {
      bn: "পার্সোনাল পোর্টফোলিও ডেভেলপমেন্ট",
      en: "Personal Portfolio Development",
    },
    summary: {
      bn: "ফাউন্ডার, পরামর্শক ও পেশাজীবীদের কাজ, অভিজ্ঞতা ও পরিচয় তুলে ধরার নিজস্ব ওয়েবসাইট।",
      en: "A calm personal domain to present your work, credentials, and direct contact options.",
    },
    detailParagraph: {
      bn: "ডাক্তার, আইনজীবী, আর্কিটেক্ট, ফাউন্ডার, কনসালটেন্ট কিংবা ক্রিয়েটিভ পেশাজীবীদের নিজের নামে (.com) একটি গোছানো ডিজিটাল পরিচয় গড়ে তুলুন। আপনার অভিজ্ঞতা, প্রজেক্ট কেস স্টাডি, পাবলিকেশন এবং অ্যাপয়েন্টমেন্ট বা যোগাযোগের মাধ্যম এক জায়গায় পরিপাটিভাবে সাজানো থাকে।",
      en: "Launch a dedicated personal domain for founders, physicians, advocates, architects, consultants, and executives to present credentials, selected projects, publications, and direct consultation booking.",
    },
    deliverables: {
      bn: "নিজস্ব ডোমেইন · প্রজেক্ট আর্কাইভ · সরাসরি যোগাযোগ",
      en: "Custom domain · Selected work · Direct inquiry",
    },
    featurePoints: {
      bn: [
        "নিজের নামে কাস্টম ডোমেইন এবং প্রফেশনাল প্রোফাইল প্রেজেন্টেশন।",
        "প্রজেক্ট গ্যালারি, অভিজ্ঞতা, সার্টিফিকেশন ও আর্টিকেল প্রকাশের সেকশন।",
        "অ্যাপয়েন্টমেন্ট বুকিং রিকোয়েস্ট, সিভি ডাউনলোড এবং QR ও NFC শেয়ারিং।",
        "বাংলা ও ইংরেজি উভয় ভাষায় তথ্য প্রদর্শনের পূর্ণ সুবিধা।",
      ],
      en: [
        "Custom personal domain with a structured biography and career timeline.",
        "Filterable portfolio archive, publications, and media highlights.",
        "Consultation booking flow, downloadable CV, and smart QR or NFC sharing.",
        "Full bilingual Bangla and English reader experience.",
      ],
    },
    idealFor: {
      bn: ["ফাউন্ডার ও CEO", "ডাক্তার ও আইনজীবী", "কনসালটেন্ট ও ট্রেইনার", "আর্কিটেক্ট ও ডিজাইনার"],
      en: ["Founders & executives", "Doctors & lawyers", "Consultants", "Architects & creators"],
    },
    timeline: {
      bn: "৩ থেকে ৫ কর্মদিবস",
      en: "3 to 5 business days",
    },
    techStack: "Next.js 15 · Custom CMS · Fast Edge Hosting",
    imageUrl: "/portfolio/foliobd-og.jpg",
    windowLabel: "foliobd.com | Digital Portfolio & Intro Platform",
    liveReferenceUrl: "https://foliobd.com/",
    liveReferenceText: "foliobd.com",
  },
  {
    id: "organizational-portfolio",
    number: "03",
    category: "web-portfolio",
    categoryLabel: {
      bn: "কর্পোরেট ও প্রতিষ্ঠান প্রোফাইল",
      en: "Corporate & Institutional Web",
    },
    title: {
      bn: "কর্পোরেট ও অর্গানাইজেশনাল ওয়েবসাইট",
      en: "Corporate & Organizational Website",
    },
    summary: {
      bn: "কোম্পানি, এজেন্সি বা প্রতিষ্ঠানের প্রোফাইল, টিম ও কাজের বিবরণ গোছানোভাবে উপস্থাপনের কর্পোরেট সাইট।",
      en: "Structured company websites showcasing your profile, leadership, capabilities, and projects.",
    },
    detailParagraph: {
      bn: "দেশি ও বিদেশি ক্লায়েন্ট, কর্পোরেট পার্টনার বা টেন্ডারের সামনে আপনার প্রতিষ্ঠানের গ্রহণযোগ্যতা বাড়াতে একটি সুসংগঠিত কর্পোরেট ওয়েবসাইট অপরিহার্য। এতে সার্ভিস ডিরেক্টরি, সম্পন্ন প্রজেক্ট, লিডারশিপ টিম, ডকুমেন্ট ডাউনলোড ও ইন্টারঅ্যাক্টিভ ক্যালকুলেটর বা কোটেশন ফর্ম যুক্ত করা যায়।",
      en: "Build institutional trust with domestic and international buyers through structured service directories, leadership profiles, case studies, compliance documents, and interactive tools such as calculators or RFQ forms.",
    },
    deliverables: {
      bn: "প্রতিষ্ঠানের পরিচিতি · কেস স্টাডি · টিম ও যোগাযোগ",
      en: "Company overview · Case studies · Team directory",
    },
    featurePoints: {
      bn: [
        "বিভাগওয়ারী সার্ভিস ডিরেক্টরি, প্রজেক্ট কেস স্টাডি এবং ক্লায়েন্ট তালিকা।",
        "বোর্ড মেম্বার ও টিম প্রোফাইল, ক্যারিয়ার সার্কুলার এবং নোটিশ বা ব্লগ মডিউল।",
        "বাংলা ও ইংরেজি দ্বিভাষিক ইন্টারফেস এবং কোম্পানি প্রোফাইল পিডিএফ ডাউনলোড।",
        "কাস্টম ইন্টারঅ্যাক্টিভ টুল, যেমন ট্যাক্স বা ইএমআই ক্যালকুলেটর এবং প্রপোজাল ফর্ম।",
      ],
      en: [
        "Structured service directory, project case studies, and client roster.",
        "Leadership directory, career listings, and news or resource hub.",
        "Bilingual Bangla and English experience with company profile downloads.",
        "Custom interactive calculators and structured RFQ quotation forms.",
      ],
    },
    idealFor: {
      bn: ["ল ও ট্যাক্স ফার্ম", "কনস্ট্রাকশন ও রিয়েল এস্টেট", "এজেন্সি ও গার্মেন্টস বায়িং হাউজ", "শিক্ষা ও এনজিও প্রতিষ্ঠান"],
      en: ["Law & tax firms", "Real estate & construction", "Agencies & exporters", "Institutes & NGOs"],
    },
    timeline: {
      bn: "৫ থেকে ৮ কর্মদিবস",
      en: "5 to 8 business days",
    },
    techStack: "Next.js 15 · Bilingual i18n · PostgreSQL",
    imageUrl: "/portfolio/legalmax-website.jpg",
    windowLabel: "thelegalmax.com | Corporate Legal & Tax Portal",
    liveReferenceUrl: "https://thelegalmax.com/",
    liveReferenceText: "thelegalmax.com",
  },
  {
    id: "custom-website-build",
    number: "04",
    category: "custom-system",
    categoryLabel: {
      bn: "কাস্টম ওয়েব প্ল্যাটফর্ম",
      en: "Bespoke Web Application",
    },
    title: {
      bn: "কাস্টম ওয়েবসাইট ও পোর্টাল বিল্ড",
      en: "Custom Website & Portal Build",
    },
    summary: {
      bn: "রেডিমেড টেমপ্লেটের বাইরে আপনার নিজস্ব পরিকল্পনা ও বিজনেস লজিক অনুযায়ী শূন্য থেকে তৈরি ওয়েব প্ল্যাটফর্ম।",
      en: "Bespoke web applications designed and engineered from scratch around your business rules.",
    },
    detailParagraph: {
      bn: "যখন আপনার প্রজেক্টে সাধারণ ওয়েবসাইটের চেয়ে বেশি কিছু প্রয়োজন হয়, যেমন ডাক্তার অ্যাপয়েন্টমেন্ট বুকিং, কোর্স বা ইভেন্ট রেজিস্ট্রেশন, কাস্টমার লগইন পোর্টাল, ডিরেক্টরি ফিল্টারিং কিংবা বিকাশ ও SSLCommerz পেমেন্ট গেটওয়ে, তখন আমরা শূন্য থেকে সম্পূর্ণ কাস্টম আর্কিটেকচারে তা নির্মাণ করি।",
      en: "When standard themes fall short for multi branch appointment booking, course or event portals, member dashboards, dynamic directories, or bKash and SSLCommerz token payments, we architect and build your platform cleanly from scratch.",
    },
    deliverables: {
      bn: "কাস্টম ইন্টারফেস · আধুনিক ফ্রন্টএন্ড · স্কেলেবল কোডবেস",
      en: "Tailored UI · Modern frontend · Maintainable code",
    },
    featurePoints: {
      bn: [
        "আপনার বিজনেস লজিক অনুযায়ী শতভাগ কাস্টম ইন্টারফেস ও ডাটাবেজ স্কিমা।",
        "কাস্টমার বা মেম্বার লগইন পোর্টাল, বুকিং স্লট এবং অটোমেটিক পিডিএফ স্লিপ।",
        "bKash, Nagad ও SSLCommerz পেমেন্ট এবং অটোমেটেড SMS নোটিফিকেশন।",
        "ভবিষ্যতে নতুন ফিচার বা মোবাইল অ্যাপ যুক্ত করার উপযোগী পরিচ্ছন্ন REST API।",
      ],
      en: [
        "Bespoke interface and relational database modeled around your exact workflow.",
        "Customer login portals, live slot booking, and automated PDF receipts.",
        "bKash, Nagad, and SSLCommerz payments paired with automated SMS alerts.",
        "Clean REST API ready for future mobile apps or third party integrations.",
      ],
    },
    idealFor: {
      bn: ["ডায়াগনস্টিক ও হাসপাতাল", "কোচিং ও এডটেক প্ল্যাটফর্ম", "ট্রাভেল ও সার্ভিস বুকিং", "মেম্বারশিপ পোর্টাল"],
      en: ["Healthcare & clinics", "EdTech & academies", "Booking platforms", "Directories & portals"],
    },
    timeline: {
      bn: "৭ থেকে ১৪ কর্মদিবস",
      en: "7 to 14 business days",
    },
    techStack: "Next.js 15 · Node.js 22 · Prisma · PostgreSQL 17",
    imageUrl: "/images/services/custom-web-platform.jpg",
    windowLabel: "Custom Booking, Directory & Client Portal UI",
  },
  {
    id: "system-build",
    number: "05",
    category: "custom-system",
    categoryLabel: {
      bn: "অপারেশনাল অটোমেশন সিস্টেম",
      en: "Operational Web Software",
    },
    title: {
      bn: "কাস্টম অপারেশনাল সিস্টেম বিল্ড",
      en: "Custom Operational System Build",
    },
    summary: {
      bn: "প্রতিদিনের ম্যানুয়াল কাজ সহজ করতে আপনার অফিসের কাজের ধরন অনুযায়ী তৈরি কাস্টম ওয়েব সফটওয়্যার।",
      en: "Purpose built web software shaped around your daily operational approvals and dispatch workflows.",
    },
    detailParagraph: {
      bn: "খাতা কলম, ছড়িয়ে থাকা Excel শিট বা চ্যাট গ্রুপে হারিয়ে যাওয়া অফিসের প্রতিদিনের কাজগুলোকে একটি সুশৃঙ্খল ওয়েব সফটওয়্যারে নিয়ে আসুন। কে কোন কাজ জমা দিল, কে অনুমোদন করল এবং কোন কাজ বাকি আছে তা রোল ভিত্তিক পারমিশন ও অডিট লগসহ সবসময় পরিষ্কার থাকে।",
      en: "Replace scattered spreadsheets and manual chat threads with a structured internal web application. Track requisitions, multi step approvals, field dispatches, and service tickets with role permissions and complete audit logs.",
    },
    deliverables: {
      bn: "কাস্টম ওয়ার্কফ্লো · ইউজার রোল · নিরাপদ ডাটাবেজ",
      en: "Custom workflow · Role permissions · Reliable database",
    },
    featurePoints: {
      bn: [
        "ধাপে ধাপে অ্যাপ্রুভাল ওয়ার্কফ্লো এবং তাৎক্ষণিক স্ট্যাটাস বোর্ড।",
        "অ্যাডমিন, ম্যানেজার, একাউন্টস ও ফিল্ড স্টাফদের আলাদা রোল পারমিশন।",
        "ডকুমেন্ট ও ইনভয়েস আপলোড, সম্পূর্ণ অডিট লগ এবং অটোমেটেড অ্যালার্ট।",
        "ক্লাউড বা প্রাইভেট সার্ভারে নিরাপদ এনক্রিপ্টেড ডাটাবেজ ব্যাকআপ।",
      ],
      en: [
        "Multi stage approval queues and live operational status boards.",
        "Granular role based access control for Admin, Manager, Accounts, and Staff.",
        "Document attachments, immutable activity audit trails, and SMS or email alerts.",
        "Automated daily backups on isolated PostgreSQL infrastructure.",
      ],
    },
    idealFor: {
      bn: ["লজিস্টিকস ও ডিস্ট্রিবিউশন", "সার্ভিস ও মেইনটেন্যান্স টিম", "শাখা ভিত্তিক অফিস", "ইমপোর্ট ও সাপ্লাই চেইন"],
      en: ["Logistics & dispatch", "Multi branch operations", "Field service teams", "Supply chain"],
    },
    timeline: {
      bn: "১০ থেকে ১৮ কর্মদিবস",
      en: "10 to 18 business days",
    },
    techStack: "Next.js 15 · Express · RBAC + 2FA · PostgreSQL 17",
    imageUrl: "/images/services/custom-workflow-system.jpg",
    windowLabel: "OpsFlow | Role Based Approval & Dispatch System",
  },
  {
    id: "internal-office-crm",
    number: "06",
    category: "crm-erp",
    categoryLabel: {
      bn: "সেলস ও অফিস সিআরএম",
      en: "Internal Sales & Office CRM",
    },
    title: {
      bn: "ইন্টারনাল অফিস সিআরএম সফটওয়্যার",
      en: "Internal Office CRM Software",
    },
    summary: {
      bn: "ক্লায়েন্ট তথ্য, ফলোআপ ও সেলস টিমের প্রতিদিনের কাজ এক জায়গায় পরিচালনার প্রাইভেট সিআরএম।",
      en: "Private internal CRM to organize leads, scheduled follow ups, and daily team performance.",
    },
    detailParagraph: {
      bn: "ফেসবুক অ্যাড, ওয়েবসাইট বা ফোনে আসা শত শত লিড যাতে হারিয়ে না যায় সেজন্য আমরা তৈরি করি আপনার নিজস্ব সেলস ও অ্যাডমিন সিআরএম। প্রতিটি এক্সিকিউটিভ আজ কয়টি কল করেছেন, কার ফলোআপ কখন বাকি, কত টাকা আদায় হয়েছে এবং কত বকেয়া আছে তা অ্যাডমিন ড্যাশবোর্ড থেকে এক নজরে ট্র্যাক করতে পারবেন।",
      en: "Stop losing paid Facebook ad leads inside spreadsheets. Assign incoming leads to executives, trigger scheduled follow up alerts, track enrollments or closed deals, monitor outstanding dues, and review daily staff KPIs from one hub.",
    },
    deliverables: {
      bn: "লিড ও ক্লায়েন্ট তালিকা · ফলোআপ নোট · টিম অ্যাক্টিভিটি",
      en: "Lead tracking · Follow up logs · Team assignments",
    },
    featurePoints: {
      bn: [
        "প্রায়োরিটি লিড পাইপলাইন এবং অটো ফলোআপ রিমাইন্ডার কিউ।",
        "টিম মেম্বারদের প্রতিদিনের কল লগ, সক্রিয় সময় ও কনভার্সন ট্র্যাকার।",
        "ক্লায়েন্ট পেমেন্ট কালেকশন, কিস্তি ও বকেয়া হিসাবের পূর্ণাঙ্গ লেজার।",
        "মাসিক সেলস রিপোর্ট, CSV বা PDF ডাউনলোড এবং স্টাফ পারমিশন কন্ট্রোল।",
      ],
      en: [
        "Priority lead pipelines with overdue and scheduled follow up alerts.",
        "Executive daily call logs, active hours, and conversion KPI boards.",
        "Client payment collection, installment schedules, and due ledgers.",
        "Date range performance filtering, CSV exports, and staff access control.",
      ],
    },
    idealFor: {
      bn: ["এডুকেশন ও ভিসা কনসালটেন্সি", "রিয়েল এস্টেট ও প্রপার্টি সেলস", "ডিজিটাল ও বি২বি এজেন্সি", "কর্পোরেট সেলস টিম"],
      en: ["Education & visa firms", "Real estate sales", "B2B & service agencies", "Call & sales desks"],
    },
    timeline: {
      bn: "১০ থেকে ১৫ কর্মদিবস",
      en: "10 to 15 business days",
    },
    techStack: "React 19 · Node.js 22 · Real Time Queue · PostgreSQL 17",
    imageUrl: "/portfolio/fluentlearner-crm-v2.jpg",
    windowLabel: "FluentLearner | Live Sales & Admission CRM Hub",
  },
  {
    id: "erp-build",
    number: "07",
    category: "crm-erp",
    categoryLabel: {
      bn: "এন্টারপ্রাইজ রিসোর্স প্ল্যানিং",
      en: "Unified Enterprise ERP",
    },
    title: {
      bn: "মডিউলার ইআরপি সফটওয়্যার বিল্ড",
      en: "Modular ERP Software Build",
    },
    summary: {
      bn: "ইনভেন্টরি, একাউন্টস, এইচআর ও বিভিন্ন বিভাগকে এক সিস্টেমে সংযুক্ত করার পূর্ণাঙ্গ ইআরপি সফটওয়্যার।",
      en: "Unified ERP connecting inventory, accounting, HR payroll, and multi branch operations.",
    },
    detailParagraph: {
      bn: "একাধিক গোডাউন বা শাখা, পারচেজ ও সাপ্লায়ার লেজার, ডাবল এন্ট্রি একাউন্টস, ভ্যাট চালান এবং কর্মীদের উপস্থিতি ও বেতন ব্যবস্থাপনা একটি নিরাপদ কেন্দ্রীয় সফটওয়্যারে সংযুক্ত করুন। এতে প্রতি ইউজার অনুযায়ী কোনো মাসিক ভাড়া গুনতে হয় না।",
      en: "Connect multi warehouse inventory, supplier procurement, double entry accounting, billing, and HR payroll inside one unified ERP owned outright by your company with zero recurring per user seat fees.",
    },
    deliverables: {
      bn: "স্টক ও হিসাব · মাল্টি ডিপার্টমেন্ট · স্পষ্ট রিপোর্ট",
      en: "Inventory & finance · Department sync · Clear reporting",
    },
    featurePoints: {
      bn: [
        "মাল্টি ওয়্যারহাউজ স্টক, ব্যাচ ট্র্যাকিং ও লো স্টক রিঅর্ডার অ্যালার্ট।",
        "পার্চেজ অর্ডার, সাপ্লায়ার পেমেন্ট, কাস্টমার বিলিং ও লাভ ক্ষতির হিসাব।",
        "কর্মীদের হাজিরা, ছুটি ও মাসিক স্যালারি শিট তৈরির HR ও পেরোল মডিউল।",
        "ম্যানেজমেন্ট ড্যাশবোর্ড, শাখাভিত্তিক হিসাব এবং পূর্ণাঙ্গ ব্যালেন্স শিট রিপোর্ট।",
      ],
      en: [
        "Multi warehouse stock ledger, batch tracking, and low stock reorder alerts.",
        "Purchase orders, supplier payables, invoicing, and profit and loss accounting.",
        "Employee attendance, leave management, and automated monthly payroll sheets.",
        "Executive branch level financial dashboards and audit ready exports.",
      ],
    },
    idealFor: {
      bn: ["ম্যানুফ্যাকচারিং ও ফ্যাক্টরি", "হোলসেল ও ডিস্ট্রিবিউশন কোম্পানি", "মাল্টি ব্রাঞ্চ রিটেইল চেইন", "ইমপোর্ট ও এক্সপোর্ট গ্রুপ"],
      en: ["Manufacturing", "Wholesale & distribution", "Multi branch retail", "Trading groups"],
    },
    timeline: {
      bn: "৩ থেকে ৬ সপ্তাহ (মাইলস্টোন ভিত্তিক)",
      en: "3 to 6 weeks (milestone based)",
    },
    techStack: "Next.js 15 · Node.js 22 · ACID PostgreSQL 17 · Docker",
    imageUrl: "/images/services/enterprise-erp-suite.jpg",
    windowLabel: "NexteraX Unified ERP | Inventory, Accounts & HR",
  },
];

export const ENGINEERING_PROCESS_STEPS = [
  {
    step: "01",
    title: {
      bn: "প্রয়োজন বিশ্লেষণ ও লিখিত প্রপোজাল",
      en: "Scope Discovery & Written Proposal",
    },
    desc: {
      bn: "আপনার ব্যবসার ধরন, প্রয়োজনীয় ফিচার ও লক্ষ্য শুনে আমরা কাজ শুরুর আগেই ফিচার তালিকা, সময়সীমা ও নির্দিষ্ট বাজেট লিখিতভাবে চূড়ান্ত করি।",
      en: "We review your workflow on a direct call or WhatsApp, then deliver a written scope with clear deliverables, timeline, and fixed milestone pricing.",
    },
  },
  {
    step: "02",
    title: {
      bn: "ইন্টারফেস ও ডাটাবেজ আর্কিটেকচার",
      en: "UI Structure & Database Design",
    },
    desc: {
      bn: "রেডিমেড ভারী থিম নয়, বরং আপনার ব্র্যান্ড ও টিমের ব্যবহারের সুবিধার্থে পরিচ্ছন্ন ইন্টারফেস এবং দ্রুতগতির ডাটাবেজ কাঠামো ডিজাইন করা হয়।",
      en: "We design a clean interface and model an isolated PostgreSQL schema around your exact operational rules.",
    },
  },
  {
    step: "03",
    title: {
      bn: "ডেভেলপমেন্ট ও স্টেজিং প্রিভিউ",
      en: "Engineering & Staging Review",
    },
    desc: {
      bn: "ডেভেলপমেন্ট চলাকালীন আপনি টেস্ট লিংকে লাইভ অগ্রগতি দেখতে পারবেন এবং আপনার মতামত অনুযায়ী প্রয়োজনীয় সমন্বয় করে নেওয়া হবে।",
      en: "You test real working screens on a private staging link throughout build milestones so feedback is refined before launch.",
    },
  },
  {
    step: "04",
    title: {
      bn: "নিজস্ব ডোমেইনে লাইভ ও ফ্রি সাপোর্ট",
      en: "Live Deployment & Warranty Support",
    },
    desc: {
      bn: "আপনার ডোমেইন ও সার্ভারে SSL সহ লাইভ ডিপ্লয়মেন্ট, অ্যাডমিন টিমকে প্রশিক্ষণ এবং হস্তান্তরের পর ৩০ থেকে ৯০ দিনের ফ্রি টেকনিক্যাল ওয়ারেন্টি দেওয়া হয়।",
      en: "We deploy to your domain with SSL, train your admin team, and back every build with 30 to 90 days of free technical warranty support.",
    },
  },
];

export const SERVICES_PAGE_FAQS = [
  {
    q: {
      bn: "একটি ওয়েবসাইট বা সিআরএম তৈরি করতে কত দিন সময় লাগে এবং খরচ কীভাবে নির্ধারিত হয়?",
      en: "How long does a custom website or CRM take, and how is pricing structured?",
    },
    a: {
      bn: "পার্সোনাল বা কর্পোরেট পোর্টফোলিও ওয়েবসাইট ৩ থেকে ৮ কর্মদিবসে, কাস্টম ওয়েব প্ল্যাটফর্ম ও অফিস সিআরএম ১০ থেকে ১৫ কর্মদিবসে এবং ইআরপি সিস্টেম ৩ থেকে ৬ সপ্তাহে ডেলিভারি হয়। প্রজেক্টের ফিচার অনুযায়ী এককালীন ফিক্সড বাজেটে মাইলস্টোন কিস্তিতে কাজ করা হয় এবং এতে কোনো লুকানো চার্জ থাকে না।",
      en: "Portfolio and corporate websites launch in 3 to 8 business days, custom web portals and office CRMs take 10 to 15 business days, and full ERP builds take 3 to 6 weeks. Pricing is fixed one time per agreed scope and paid in clear milestones.",
    },
  },
  {
    q: {
      bn: "ডোমেইন, ডাটাবেজ ও ওয়েবসাইটের পূর্ণ মালিকানা কার কাছে থাকবে?",
      en: "Who owns the custom domain, database, and deployed system?",
    },
    a: {
      bn: "শতভাগ মালিকানা আপনার ও আপনার প্রতিষ্ঠানের নামে থাকবে। আপনার নিজস্ব ডোমেইন ও পৃথক ডাটাবেজে সিস্টেম সেটআপ করা হয় এবং প্রতি মাসে আমাদের কোনো সেলস কমিশন বা প্রতি ইউজার ভাড়া দিতে হয় না।",
      en: "You own 100% of your domain, brand content, and isolated PostgreSQL database. Unlike SaaS tools that charge per staff seat every month, your custom system has zero monthly license or commission fees.",
    },
  },
  {
    q: {
      bn: "ওয়ার্ডপ্রেস টেমপ্লেটের বদলে Next.js ও কাস্টম কোডে ওয়েবসাইট বানানোর সুবিধা কী?",
      en: "Why choose Next.js 15 and PostgreSQL over standard WordPress templates?",
    },
    a: {
      bn: "সাধারণ প্লাগইন নির্ভর ওয়ার্ডপ্রেস সাইট কয়েক মাস পর ধীরগতির ও নিরাপত্তা ঝুঁকিতে পড়ে এবং ফেসবুক অ্যাডের ভিজিটররা পেজ খোলার আগেই বেরিয়ে যান। আমাদের Next.js 15 ও PostgreSQL সাইট এক সেকেন্ডের কম সময়ে লোড হয়, সর্বোচ্চ নিরাপদ থাকে এবং হাজারো ভিজিটরেও ধীর হয় না।",
      en: "Plugin heavy WordPress sites slow down paid ad landing pages and require constant security patching. Next.js 15 and PostgreSQL load rapidly on mobile, convert ad clicks cleanly, and scale reliably for years.",
    },
  },
  {
    q: {
      bn: "প্রজেক্ট বুঝিয়ে দেওয়ার পর কোনো সমস্যা হলে বা নতুন ফিচার লাগলে সাপোর্ট পাব কি?",
      en: "Do you provide technical support and future feature upgrades after handover?",
    },
    a: {
      bn: "হ্যাঁ, প্রতিটি প্রজেক্ট লাইভ হওয়ার পর ৩০ থেকে ৯০ দিনের ফ্রি টেকনিক্যাল ওয়ারেন্টি সাপোর্ট থাকে। এছাড়া আপনার ব্যবসা বড় হলে যেকোনো সময় নতুন মডিউল বা মোবাইল অ্যাপ যুক্ত করে নেওয়া যাবে।",
      en: "Yes. Every project includes 30 to 90 days of complimentary post launch technical warranty and training, and our modular codebase makes adding new departments or features straightforward anytime.",
    },
  },
];

export const BRIEF_FEATURE_CHIPS: {
  id: string;
  bn: string;
  en: string;
}[] = [
  { id: "bilingual", bn: "বাংলা ও English ভাষা", en: "Bangla & English UI" },
  { id: "admin-cms", bn: "সহজ অ্যাডমিন ড্যাশবোর্ড", en: "Easy admin panel" },
  { id: "lead-crm", bn: "লিড ও ফলোআপ ট্র্যাকিং", en: "Lead & follow up CRM" },
  { id: "payment-bkash", bn: "bKash / পেমেন্ট ও ইনভয়েস", en: "bKash / payment & invoice" },
  { id: "staff-roles", bn: "স্টাফ রোল ও পারমিশন", en: "Staff roles & access" },
  { id: "booking-calc", bn: "বুকিং স্লট / ক্যালকুলেটর", en: "Booking or calculator tool" },
  { id: "reports-pdf", bn: "রিপোর্ট ও PDF/CSV ডাউনলোড", en: "Reports & PDF/CSV export" },
  { id: "seo-ads", bn: "Google SEO ও Pixel/CAPI সেটআপ", en: "SEO & Meta Pixel/CAPI" },
];

export interface ClientQuoteTemplate {
  id: "legalmax" | "fluentlearner" | "nexaamart";
  monogram: string;
  tabLabel: string;
  avatarUrl?: string;
  serviceTag: { bn: string; en: string };
  quote: { bn: string; en: string };
  clientName: { bn: string; en: string };
  clientRole: { bn: string; en: string };
  liveUrl?: string;
  liveDomainLabel?: string;
}

export const CLIENT_QUOTE_TEMPLATES: ClientQuoteTemplate[] = [
  {
    id: "legalmax",
    monogram: "LM",
    tabLabel: "LegalMax",
    avatarUrl: undefined,
    serviceTag: {
      bn: "কর্পোরেট পোর্টফোলিও ও ট্যাক্স টুল",
      en: "Corporate Web & Tax Calculator",
    },
    quote: {
      bn: "“আমাদের দ্বিভাষিক কর্পোরেট ওয়েবসাইট এবং ইনকাম ট্যাক্স ক্যালকুলেটরটি নির্ধারিত সময়ের মধ্যেই লাইভ হয়েছে। ক্লায়েন্টরা এখন সাইট থেকেই সার্ভিস বুঝে সরাসরি কনসালটেশন বুক করতে পারছেন।”",
      en: "“Our bilingual advisory portal and interactive income tax calculator went live right on schedule. Clients now review services and book consultations directly from the site.”",
    },
    clientName: {
      bn: "ফাউন্ডার ও ম্যানেজিং পার্টনার",
      en: "Founder & Managing Partner",
    },
    clientRole: {
      bn: "LegalMax BD · কর্পোরেট ও ট্যাক্স কনসালটেন্সি",
      en: "LegalMax BD · Legal & Tax Advisory",
    },
    liveUrl: "https://thelegalmax.com/",
    liveDomainLabel: "thelegalmax.com",
  },
  {
    id: "fluentlearner",
    monogram: "FL",
    tabLabel: "FluentLearner",
    avatarUrl: undefined,
    serviceTag: {
      bn: "ইন্টারনাল সেলস ও অ্যাডমিন CRM",
      en: "Internal Sales & Admin CRM",
    },
    quote: {
      bn: "“আগে স্প্রেডশিটে অনেক লিড মিস হয়ে যেত। কাস্টম সিআরএম নেওয়ার পর প্রতিদিনের ফলোআপ অ্যালার্ট, স্টুডেন্ট এনরোলমেন্ট এবং বকেয়া কালেকশন এক ড্যাশবোর্ড থেকেই নিয়ন্ত্রণে থাকে।”",
      en: "“Leads used to slip through scattered sheets. With our custom CRM, daily follow up queues, enrollments, and due collections stay organized in one dashboard.”",
    },
    clientName: {
      bn: "ফাউন্ডার ও অপারেশনস হেড",
      en: "Founder & Operations Lead",
    },
    clientRole: {
      bn: "FluentLearner · সেলস ও অ্যাডমিশন হাব",
      en: "FluentLearner · Sales & Admission Hub",
    },
    liveDomainLabel: "Internal CRM",
  },
  {
    id: "nexaamart",
    monogram: "NM",
    tabLabel: "Nexa Mart",
    avatarUrl: undefined,
    serviceTag: {
      bn: "ই কমার্স স্টোরফ্রন্ট ও ক্যাটালগ",
      en: "E-Commerce Storefront",
    },
    quote: {
      bn: "“ফেসবুক অ্যাড থেকে আসা কাস্টমারদের জন্য সাইটটি মোবাইলে খুবই দ্রুত ওপেন হয়। মাল্টি ক্যাটাগরি পণ্য সাজানো এবং ক্যাশ অন ডেলিভারি অর্ডার প্রসেস করা আগের চেয়ে অনেক সহজ হয়েছে।”",
      en: "“Pages open fast on mobile for our paid social traffic, and managing multi category products alongside nationwide cash on delivery orders is effortless for our team.”",
    },
    clientName: {
      bn: "ফাউন্ডার ও সিইও",
      en: "Founder & CEO",
    },
    clientRole: {
      bn: "Nexa Mart BD · মাল্টি ক্যাটাগরি ই কমার্স",
      en: "Nexa Mart BD · D2C E-Commerce Store",
    },
    liveUrl: "https://nexaamartbd.com/",
    liveDomainLabel: "nexaamartbd.com",
  },
];

export const CLIENT_FEEDBACK_FORM_SHORT_URL =
  "https://forms.gle/FmAuPu4WQKs2w1xe9";

export const CLIENT_FEEDBACK_FORM_ACTION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeNnCxCYd42X7ZWGvDO3ixVw626CB8hvfrmOsbGjcYa5lRC0g/formResponse";

export const CLIENT_FEEDBACK_HEADER_IMAGE =
  "/images/feedback-header-banner.jpg";

export function getServiceInquiryText(titleEn: string): string {
  return `Hello NexteraX Digital, I would like to discuss a *${titleEn}* project and get a timeline & quotation.`;
}

export type { Lang };
