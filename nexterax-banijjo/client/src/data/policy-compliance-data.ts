import type { Lang } from "./banijjo-data";

export type PolicySlug =
  | "privacy"
  | "terms"
  | "refund-policy"
  | "cookie-policy";

export interface PolicySection {
  id: string;
  number: string;
  heading: { bn: string; en: string };
  paragraphs: { bn: string[]; en: string[] };
  bullets?: { bn: string[]; en: string[] };
}

export interface PolicyDocument {
  slug: PolicySlug;
  href: string;
  shortLabel: { bn: string; en: string };
  eyebrow: { bn: string; en: string };
  title: { bn: string; en: string };
  summary: { bn: string; en: string };
  effectiveDate: { bn: string; en: string };
  lastUpdated: { bn: string; en: string };
  sections: PolicySection[];
}

export const POLICY_NAV_ITEMS: {
  slug: PolicySlug;
  href: string;
  label: Record<Lang, string>;
}[] = [
  {
    slug: "privacy",
    href: "/privacy/",
    label: { bn: "প্রাইভেসি পলিসি", en: "Privacy Policy" },
  },
  {
    slug: "terms",
    href: "/terms/",
    label: { bn: "ব্যবহারের শর্তাবলী", en: "Terms of Service" },
  },
  {
    slug: "refund-policy",
    href: "/refund-policy/",
    label: { bn: "রিফান্ড ও ডেলিভারি নীতিমালা", en: "Refund & Delivery Policy" },
  },
  {
    slug: "cookie-policy",
    href: "/cookie-policy/",
    label: { bn: "কুকি ও বিজ্ঞাপন নীতিমালা", en: "Cookie & Ad Policy" },
  },
];

export const POLICY_DOCUMENTS: Record<PolicySlug, PolicyDocument> = {
  privacy: {
    slug: "privacy",
    href: "/privacy/",
    shortLabel: { bn: "প্রাইভেসি পলিসি", en: "Privacy Policy" },
    eyebrow: {
      bn: "লিগ্যাল ও প্রাইভেসি কমপ্লায়েন্স",
      en: "Legal & privacy compliance",
    },
    title: {
      bn: "গোপনীয়তা নীতিমালা (Privacy Policy)",
      en: "Privacy Policy",
    },
    summary: {
      bn: "বাণিজ্য স্টুডিও (Banijjo Studio) কীভাবে আপনার তথ্য সংগ্রহ, ব্যবহার ও সুরক্ষিত রাখে এবং তৃতীয় পক্ষের কুকি ও বিজ্ঞাপন প্রযুক্তি কীভাবে কাজ করে তার স্বচ্ছ বিবরণ।",
      en: "How Banijjo Studio collect, use, and safeguard visitor and client information, including transparent disclosures for analytics and advertising cookies.",
    },
    effectiveDate: { bn: "১ নভেম্বর ২০২৬", en: "1 November 2026" },
    lastUpdated: { bn: "২৮ নভেম্বর ২০২৬", en: "28 November 2026" },
    sections: [
      {
        id: "scope-controller",
        number: "01",
        heading: {
          bn: "পরিধি ও ডাটা কন্ট্রোলার পরিচিতি",
          en: "Scope and data controller",
        },
        paragraphs: {
          bn: [
            "এই গোপনীয়তা নীতিমালা banijjostudio.com ওয়েবসাইট, Banijjo Studio (বাণিজ্য স্টুডিও) প্ল্যাটফর্ম প্রিভিউ, লাইভ ডেমো স্টোরফ্রন্ট (/live-store/) এবং কাস্টম সফটওয়্যার সার্ভিস পেজের (/services/) সকল ভিজিটর ও ক্লায়েন্টের জন্য প্রযোজ্য।",
            "এই ওয়েবসাইট ও সেবাগুলো পরিচালনাকারী প্রতিষ্ঠান হলো Banijjo Studio (ঢাকা, বাংলাদেশ)। যেকোনো তথ্য-সংক্রান্ত প্রশ্নের জন্য আমাদের সাথে info@banijjostudio.com অথবা +880 1601-401607 নাম্বারে যোগাযোগ করা যাবে।",
          ],
          en: [
            "This Privacy Policy applies to visitors and prospective or active clients interacting with banijjostudio.com, the Banijjo Studio marketing experience, interactive demo storefronts (/live-store/), and custom engineering pages (/services/).",
            "The data controller responsible for this website is Banijjo Studio, Dhaka, Bangladesh. You may contact our team regarding any privacy matter at info@banijjostudio.com or +880 1601-401607.",
          ],
        },
      },
      {
        id: "information-collected",
        number: "02",
        heading: {
          bn: "আমরা কী কী তথ্য সংগ্রহ করি",
          en: "Information we collect",
        },
        paragraphs: {
          bn: [
            "আমরা শুধুমাত্র সেবা প্রদান, প্রজেক্ট প্রস্তাবনা প্রস্তুত, ওয়েবসাইটের পারফরম্যান্স বিশ্লেষণ এবং বিজ্ঞাপন প্রদর্শনের জন্য প্রয়োজনীয় সীমিত তথ্য সংগ্রহ করি:",
          ],
          en: [
            "We collect only the information reasonably necessary to respond to project inquiries, operate interactive demos, measure site performance, and serve compliant advertisements:",
          ],
        },
        bullets: {
          bn: [
            "যোগাযোগের তথ্য: আপনি যখন প্রজেক্ট কনফিগারেটর, ইমেইল বা WhatsApp-এর মাধ্যমে আমাদের সাথে যোগাযোগ করেন, তখন আপনার প্রদত্ত নাম, ব্র্যান্ডের নাম, ফোন নম্বর, ইমেইল এবং প্রজেক্টের বিবরণ।",
            "ডেমো স্টোরফ্রন্ট ডাটা: /live-store/ পেজে টেস্ট অর্ডার বা কার্ট ব্যবহারের তথ্য শুধুমাত্র আপনার ব্রাউজারের সাময়িক সেশনে থাকে; এটি কোনো লাইভ পেমেন্ট চার্জ করে না।",
            "ডিভাইস ও লগ তথ্য: ব্রাউজারের ধরন, আইপি অ্যাড্রেস (সংক্ষিপ্ত/অ্যানোনিমাইজড), রেফারিং পেজ, ভাষার পছন্দ এবং কুকি সম্মতির স্ট্যাটাস।",
            "লাইভ চ্যাট: চ্যাট শুরু করতে আপনার দেওয়া নাম, ইমেইল এবং পাঠানো মেসেজ আমাদের চ্যাট সার্ভারে সংরক্ষিত হয় এবং উত্তর দেওয়ার জন্য টেলিগ্রামের মাধ্যমে আমাদের টিমের কাছে পৌঁছায়। এই তথ্য শুধু আপনার প্রশ্নের উত্তর দিতে ব্যবহৃত হয় এবং ৭ দিন পর স্বয়ংক্রিয়ভাবে মুছে যায়।",
          ],
          en: [
            "Inquiry details: Name, business or brand name, phone number, email address, and project requirements voluntarily shared via WhatsApp, email, or our proposal configurator.",
            "Interactive demo inputs: Sample cart and test checkout entries inside /live-store/ remain local to your browser session for demonstration purposes only and trigger no financial charge.",
            "Technical & usage data: Browser type, device viewport, approximate region, referring URL, language preference, and cookie consent state.",
            "Live chat: The name, email address, and messages you submit in the website chat are stored on our chat server and delivered to our team through Telegram so we can reply. This data is used only to answer your question and is automatically deleted after 7 days.",
          ],
        },
      },
      {
        id: "google-adsense-cookies",
        number: "03",
        heading: {
          bn: "Google AdSense ও তৃতীয় পক্ষের বিজ্ঞাপন কুকিজ সংক্রান্ত ঘোষণা",
          en: "Google AdSense and third-party advertising cookies",
        },
        paragraphs: {
          bn: [
            "এই ওয়েবসাইটে বিজ্ঞাপন প্রদর্শনের জন্য আমরা Google AdSense (Publisher ID: ca-pub-4428299010888936) ব্যবহার করি। Google সহ তৃতীয় পক্ষের বিজ্ঞাপন ভেন্ডররা কুকিজ (যেমন DoubleClick বা বিজ্ঞাপন কুকি) ব্যবহার করে আপনার এই ওয়েবসাইট এবং ইন্টারনেটের অন্যান্য ওয়েবসাইটে পূর্ববর্তী ভিজিটের ওপর ভিত্তি করে প্রাসঙ্গিক বিজ্ঞাপন প্রদর্শন করতে পারে।",
            "Google-এর বিজ্ঞাপন কুকি ব্যবহারের ফলে Google এবং এর পার্টনাররা ব্যবহারকারীদের আগ্রহ অনুযায়ী পার্সোনালাইজড বা নন-পার্সোনালাইজড বিজ্ঞাপন দেখাতে সক্ষম হয়। আপনি আমাদের কুকি ব্যানার বা ফুটারের ‘কুকি সেটিংস’ থেকে যেকোনো সময় বিজ্ঞাপন কুকির সম্মতি নিয়ন্ত্রণ বা প্রত্যাহার করতে পারবেন।",
          ],
          en: [
            "We use Google AdSense (Publisher ID: ca-pub-4428299010888936) to display advertisements. Third-party vendors, including Google, use cookies (such as advertising and DoubleClick cookies) to serve ads based on a user's prior visits to this website or other websites on the internet.",
            "Google's use of advertising cookies enables it and its partners to serve personalized or contextual ads to users based on their visit to our sites and/or other sites on the internet. Visitors may grant, limit, or withdraw advertising cookie consent at any time using our site's Cookie Settings control.",
          ],
        },
        bullets: {
          bn: [
            "Google Ads Settings থেকে পার্সোনালাইজড বিজ্ঞাপন বন্ধ করতে ভিজিট করুন: https://adssettings.google.com",
            "তৃতীয় পক্ষের ভেন্ডরদের পার্সোনালাইজড বিজ্ঞাপন কুকি সম্পর্কে জানতে ও অপ্ট-আউট করতে ভিজিট করুন: https://www.aboutads.info/choices/",
            "Google কীভাবে পার্টনার সাইটের তথ্য ব্যবহার করে তা বিস্তারিত জানতে দেখুন: https://policies.google.com/technologies/partner-sites",
          ],
          en: [
            "Users may opt out of personalized advertising directly by visiting Google Ads Settings: https://adssettings.google.com",
            "Alternatively, you may opt out of third-party vendor cookies for personalized advertising by visiting https://www.aboutads.info/choices/",
            "Learn more about how Google uses information from sites or apps that use its services at: https://policies.google.com/technologies/partner-sites",
          ],
        },
      },
      {
        id: "analytics-tag-manager",
        number: "04",
        heading: {
          bn: "অ্যানালিটিক্স ও Google Tag Manager",
          en: "Analytics and Google Tag Manager",
        },
        paragraphs: {
          bn: [
            "ওয়েবসাইটের লোডিং স্পিড, কোন সেকশনগুলো ভিজিটরদের কাজে লাগছে এবং কারিগরি ত্রুটি শনাক্ত করার জন্য আমরা Google Tag Manager (GTM-PBSZLL7T) ও অ্যানালিটিক্স টুল ব্যবহার করি। সম্মতি প্রদান সাপেক্ষে এই টুলগুলো সমষ্টিগত ট্রাফিক রিপোর্ট তৈরি করে। আমরা কখনোই আপনার ব্যক্তিগত তথ্য কোনো ডাটা ব্রোকারের কাছে বিক্রি করি না।",
          ],
          en: [
            "We use Google Tag Manager (GTM-PBSZLL7T) and analytics measurement to understand aggregate page engagement, diagnose technical issues, and improve user experience. Analytics storage respects your consent preference, and we never sell personal contact records to third-party data brokers.",
          ],
        },
      },
      {
        id: "merchant-store-isolation",
        number: "05",
        heading: {
          bn: "ক্লায়েন্ট ও মার্চেন্ট ডাটাবেজ সুরক্ষা",
          en: "Client database isolation and security",
        },
        paragraphs: {
          bn: [
            "যখন কোনো মার্চেন্ট বা প্রতিষ্ঠান আমাদের মাধ্যমে Banijjo Studio স্টোর, কাস্টম ওয়েবসাইট, CRM বা ERP ডিপ্লয় করেন, তখন প্রতিটি ক্লায়েন্টের জন্য আলাদা ডোমেইন ও পৃথক PostgreSQL ডাটাবেজ ব্যবহৃত হয়। ক্লায়েন্টের কাস্টমার লিস্ট, অর্ডার ডাটা এবং পেমেন্ট গেটওয়ে কী (AES-256-GCM এনক্রিপ্টেড) সম্পূর্ণভাবে সংশ্লিষ্ট ক্লায়েন্টের মালিকানায় থাকে।",
          ],
          en: [
            "When a business deploys a Banijjo Studio storefront, custom website, CRM, or ERP with Banijjo Studio, their production instance runs on an isolated PostgreSQL database under their own domain. Customer records, order ledgers, and encrypted gateway credentials belong strictly to that client.",
          ],
        },
      },
      {
        id: "your-rights-contact",
        number: "06",
        heading: {
          bn: "আপনার অধিকার ও যোগাযোগের মাধ্যম",
          en: "Your privacy rights and contact information",
        },
        paragraphs: {
          bn: [
            "প্রযোজ্য ডাটা সুরক্ষা আইন (GDPR, CCPA এবং বাংলাদেশের প্রচলিত ডিজিটাল ও তথ্য সুরক্ষা বিধিমালা) অনুযায়ী আপনার প্রদত্ত তথ্য দেখা, সংশোধন করা, মুছে ফেলার অনুরোধ করা এবং কুকি সম্মতি প্রত্যাহার করার পূর্ণ অধিকার রয়েছে।",
            "যেকোনো অনুরোধের জন্য ইমেইল করুন info@banijjostudio.com ঠিকানায়। আমরা সাধারণত ৩–৫ কর্মদিবসের মধ্যে সকল প্রাইভেসি অনুরোধ নিষ্পত্তি করি।",
          ],
          en: [
            "Under applicable privacy frameworks (including GDPR/EEA consent standards, CCPA principles, and applicable Bangladeshi digital regulations), you have the right to request access to, correction of, or deletion of personal contact data you have shared with us, and to withdraw cookie consent at any time.",
            "To exercise these rights, email info@banijjostudio.com or message +880 1601-401607. Verified requests are processed within 3–5 business days.",
          ],
        },
      },
    ],
  },

  terms: {
    slug: "terms",
    href: "/terms/",
    shortLabel: { bn: "ব্যবহারের শর্তাবলী", en: "Terms of Service" },
    eyebrow: {
      bn: "সার্ভিস ও প্ল্যাটফর্ম শর্তাবলী",
      en: "Service & platform terms",
    },
    title: {
      bn: "ব্যবহারের শর্তাবলী (Terms of Service)",
      en: "Terms of Service",
    },
    summary: {
      bn: "Banijjo Studio-এর ওয়েবসাইট ব্যবহার, Banijjo Studio প্ল্যাটফর্ম লাইসেন্স এবং কাস্টম সফটওয়্যার ডেভেলপমেন্ট সেবার আইনগত ও ব্যবসায়িক শর্তাবলী।",
      en: "Clear commercial and legal terms governing use of banijjostudio.com, Banijjo Studio deployments, and custom software engineering engagements.",
    },
    effectiveDate: { bn: "১ নভেম্বর ২০২৬", en: "1 November 2026" },
    lastUpdated: { bn: "২৮ নভেম্বর ২০২৬", en: "28 November 2026" },
    sections: [
      {
        id: "acceptance",
        number: "01",
        heading: {
          bn: "শর্তাবলী গ্রহণ ও সেবার পরিধি",
          en: "Acceptance of terms and scope of services",
        },
        paragraphs: {
          bn: [
            "banijjostudio.com ওয়েবসাইট ব্রাউজ করা, লাইভ ডেমো ব্যবহার করা অথবা আমাদের সাথে প্রজেক্ট চুক্তিতে আবদ্ধ হওয়ার মাধ্যমে আপনি এই শর্তাবলীতে সম্মতি প্রদান করছেন।",
            "Banijjo Studio দুটি প্রধান ধারায় সেবা প্রদান করে: (ক) Banijjo Studio সিঙ্গেল-ব্র্যান্ড ই-কমার্স স্টোরফ্রন্ট ও অ্যাডমিন প্ল্যাটফর্ম সেটআপ, এবং (খ) কাস্টম ওয়েবসাইট, পোর্টফোলিও, ইন্টারনাল অফিস CRM ও ERP সফটওয়্যার ডেভেলপমেন্ট।",
          ],
          en: [
            "By accessing banijjostudio.com, testing our interactive demos, or commissioning a project with Banijjo Studio, you agree to these Terms of Service.",
            "Banijjo Studio provides (a) single-brand white-label e-commerce deployments under the Banijjo Studio platform, and (b) bespoke website, portfolio, internal office CRM, and ERP software engineering.",
          ],
        },
      },
      {
        id: "ownership-licensing",
        number: "02",
        heading: {
          bn: "মালিকানা, ডোমেইন ও মেধাস্বত্ব (IP Rights)",
          en: "Ownership, custom domains, and intellectual property",
        },
        paragraphs: {
          bn: [
            "সম্পূর্ণ পেমেন্ট পরিশোধের পর ক্লায়েন্ট তার নিজস্ব ব্র্যান্ড ডোমেইন, লোগো, প্রোডাক্ট ক্যাটালগ, কাস্টমার ডাটাবেজ এবং অর্ডারের পূর্ণ মালিকানা সংরক্ষণ করেন। আমরা ক্লায়েন্টের বিক্রয়ের ওপর কোনো মাসিক কমিশন (০% কমিশন) দাবি করি না।",
            "Banijjo Studio-এর কোর ইঞ্জিন আর্কিটেকচার Banijjo Studio-এর মেধাস্বত্ব হিসেবে সংরক্ষিত থাকে এবং ক্লায়েন্টকে তার নির্ধারিত ডোমেইনে আজীবন ব্যবহারের লাইসেন্স প্রদান করা হয়। কাস্টম চুক্তিভিত্তিক সফটওয়্যারের ক্ষেত্রে সোর্স কোড ও রিপোজিটরি হস্তান্তরের শর্ত প্রজেক্ট প্রপোজাল অনুযায়ী নির্ধারিত হয়।",
          ],
          en: [
            "Upon completion of agreed project payments, the client retains 100% ownership of their custom domain name, brand assets, product catalog, customer records, and financial order data, with 0% ongoing sales commission owed to Banijjo Studio.",
            "Banijjo Studio's underlying platform engine remains intellectual property of Banijjo Studio licensed perpetually for the client's designated brand store, unless full source-code handover is explicitly included in the Enterprise or custom written agreement.",
          ],
        },
      },
      {
        id: "acceptable-use",
        number: "03",
        heading: {
          bn: "বৈধ ব্যবসা ও গ্রহণযোগ্য ব্যবহারের নীতিমালা",
          en: "Acceptable use and lawful commerce",
        },
        paragraphs: {
          bn: [
            "ক্লায়েন্ট ও ভিজিটরগণ নিশ্চিত করবেন যে আমাদের তৈরিকৃত কোনো ওয়েবসাইট বা সফটওয়্যার বাংলাদেশের প্রচলিত আইন, ডিজিটাল কমার্স পরিচালনা নির্দেশিকা বা আন্তর্জাতিক পেমেন্ট/বিজ্ঞাপন নীতির পরিপন্থী কোনো কাজে ব্যবহৃত হবে না:",
          ],
          en: [
            "Clients and visitors agree not to use our website, demos, or deployed software for any unlawful or restricted activity under Bangladeshi law or international payment and advertising standards:",
          ],
        },
        bullets: {
          bn: [
            "অবৈধ, নকল, নিষিদ্ধ বা প্রতারণামূলক পণ্য/সেবা বিক্রি বা প্রচার করা যাবে না।",
            "ম্যালওয়্যার, ফিশিং, অননুমোদিত স্ক্র্যাপিং বা সার্ভারের নিরাপত্তা বিঘ্নিত করার চেষ্টা নিষিদ্ধ।",
            "ক্রেতাদের কাছে পণ্যের মূল্য, ডেলিভারি চার্জ ও রিটার্ন নীতিমালা স্পষ্টভাবে প্রদর্শন করতে হবে।",
          ],
          en: [
            "Selling counterfeit, prohibited, deceptive, or illegal goods or services is strictly prohibited.",
            "Attempting unauthorized access, automated scraping, DDoS attacks, or reverse engineering against our infrastructure is prohibited.",
            "Merchants are responsible for accurate product pricing, tax compliance, parcel fulfillment, and customer service on their own stores.",
          ],
        },
      },
      {
        id: "third-party-services",
        number: "04",
        heading: {
          bn: "তৃতীয় পক্ষের এপিআই ও পেমেন্ট/কুরিয়ার সার্ভিস",
          en: "Third-party couriers, gateways, and external APIs",
        },
        paragraphs: {
          bn: [
            "আমাদের প্ল্যাটফর্ম Steadfast, Pathao, RedX, eCourier, Paperfly, bKash, Nagad, SSLCommerz এবং Meta/Google API-এর সাথে সংযুক্ত হতে পারে। উক্ত তৃতীয় পক্ষের নিজস্ব সার্ভার ডাউনটাইম, ফি পরিবর্তন বা মার্চেন্ট অ্যাকাউন্ট অনুমোদনের সিদ্ধান্ত সেই সংশ্লিষ্ট প্রতিষ্ঠানের শর্তাবলী দ্বারা নিয়ন্ত্রিত হবে।",
          ],
          en: [
            "Our software integrates with third-party providers such as Steadfast, Pathao, RedX, bKash, Nagad, SSLCommerz, and Meta/Google APIs. Availability, transaction fees, and account approvals of those external services are governed by their respective terms.",
          ],
        },
      },
      {
        id: "limitation-governing-law",
        number: "05",
        heading: {
          bn: "দায়বদ্ধতার সীমা ও প্রযোজ্য আইন",
          en: "Limitation of liability and governing law",
        },
        paragraphs: {
          bn: [
            "কোনো পরোক্ষ ব্যবসায়িক ক্ষতি, অ্যাড অ্যাকাউন্ট রেস্ট্রিকশন বা তৃতীয় পক্ষের হোস্টিং/কুরিয়ার বিভ্রাটের জন্য Banijjo Studio-এর সর্বোচ্চ দায়বদ্ধতা সংশ্লিষ্ট প্রজেক্টে ক্লায়েন্ট কর্তৃক পরিশোধিত ফি-এর মধ্যে সীমাবদ্ধ থাকবে। এই শর্তাবলী গণপ্রজাতন্ত্রী বাংলাদেশের প্রচলিত আইন অনুযায়ী পরিচালিত ও নিষ্পত্তি হবে।",
          ],
          en: [
            "To the maximum extent permitted by law, Banijjo Studio shall not be liable for indirect business losses, ad-account policy actions, or third-party courier/hosting outages, and aggregate liability shall not exceed the fees paid for the specific service at issue. These Terms are governed by the laws of Bangladesh.",
          ],
        },
      },
    ],
  },

  "refund-policy": {
    slug: "refund-policy",
    href: "/refund-policy/",
    shortLabel: {
      bn: "রিফান্ড ও ডেলিভারি নীতিমালা",
      en: "Refund & Delivery Policy",
    },
    eyebrow: {
      bn: "ডেলিভারি সময়সীমা ও রিফান্ড শর্ত",
      en: "Fulfillment & refund terms",
    },
    title: {
      bn: "রিফান্ড, ক্যানসেলেশন ও প্রজেক্ট ডেলিভারি নীতিমালা",
      en: "Refund, Cancellation & Delivery Policy",
    },
    summary: {
      bn: "প্রজেক্ট হস্তান্তরের নির্ধারিত সময়সীমা, রিভিশন সুবিধা, অর্ডার বাতিলের নিয়ম এবং রিফান্ড পাওয়ার স্বচ্ছ নীতিমালা।",
      en: "Clear project delivery schedules, staging acceptance milestones, cancellation rules, and refund eligibility for Banijjo Studio and custom software engagements.",
    },
    effectiveDate: { bn: "১ নভেম্বর ২০২৬", en: "1 November 2026" },
    lastUpdated: { bn: "২৮ নভেম্বর ২০২৬", en: "28 November 2026" },
    sections: [
      {
        id: "delivery-timelines",
        number: "01",
        heading: {
          bn: "প্রজেক্ট ডেলিভারি ও লাইভ করার সময়সীমা",
          en: "Project delivery and launch timelines",
        },
        paragraphs: {
          bn: [
            "ক্লায়েন্টের কাছ থেকে ডোমেইন ডিএনএস তথ্য, লোগো ও প্রয়োজনীয় উপকরণ পাওয়ার পর আমাদের নির্ধারিত ডেলিভারি সময়সীমা নিচে দেওয়া হলো:",
          ],
          en: [
            "Once domain DNS access, brand assets, and initial configuration details are provided by the client, our standard delivery timelines are:",
          ],
        },
        bullets: {
          bn: [
            "Starter Launchpad (৳২৫,০০০): ৭২ ঘণ্টা (৩ কর্মদিবস)-এর মধ্যে লাইভ ডিপ্লয়মেন্ট।",
            "Business Pro Scaler (৳৪৫,০০০): ৪–৫ কর্মদিবসের মধ্যে কুরিয়ার, পেমেন্ট ও সার্ভার CAPI সেটআপসহ হস্তান্তর।",
            "Enterprise Flagship (৳৮৫,০০০+): ৭–১০ কর্মদিবস অথবা লিখিত স্কোপ অনুযায়ী নির্ধারিত সময়।",
            "কাস্টম ওয়েবসাইট, পোর্টফোলিও, CRM ও ERP প্রজেক্ট: লিখিত প্রপোজালে উল্লেখিত মাইলস্টোন অনুযায়ী ধাপে ধাপে ডেলিভারি।",
          ],
          en: [
            "Starter Launchpad (৳25,000): Live deployment within 72 hours (3 business days).",
            "Business Pro Scaler (৳45,000): Full setup with courier, payment, and Server CAPI within 4–5 business days.",
            "Enterprise Flagship (৳85,000+): 7–10 business days or as specified in the agreed technical scope.",
            "Custom Websites, Portfolios, CRMs & ERPs: Delivered in milestone phases defined in your signed project brief.",
          ],
        },
      },
      {
        id: "cancellation-refund-eligibility",
        number: "02",
        heading: {
          bn: "অর্ডার ক্যানসেলেশন ও রিফান্ড পাওয়ার শর্তাবলী",
          en: "Cancellation and refund eligibility",
        },
        paragraphs: {
          bn: [
            "যেহেতু আমাদের প্রতিটি প্রজেক্টে ডেডিকেটেড ইঞ্জিনিয়ারিং সময়, সার্ভার প্রভিশনিং ও কাস্টম কনফিগারেশন যুক্ত থাকে, তাই রিফান্ড নিচের স্বচ্ছ নিয়ম অনুযায়ী প্রযোজ্য হবে:",
          ],
          en: [
            "Because software provisioning and custom engineering involve dedicated developer allocation and server setup, refunds are governed by the following milestone rules:",
          ],
        },
        bullets: {
          bn: [
            "কাজ শুরু হওয়ার আগে বাতিল: পেমেন্ট করার ২৪ ঘণ্টার মধ্যে এবং সার্ভার/ডোমেইন সেটআপ বা ডেভেলপমেন্ট শুরু হওয়ার আগে অর্ডার বাতিল করলে ১০০% অর্থ (গেটওয়ে চার্জ ব্যতীত) রিফান্ড করা হবে।",
            "নির্ধারিত ফিচার প্রদানে ব্যর্থতা: লিখিত প্রপোজালে প্রতিশ্রুত কোর ফিচার যদি আমরা যুক্তিসঙ্গত সময়ের মধ্যে ডেলিভারি দিতে ব্যর্থ হই, তবে ক্লায়েন্ট পূর্ণ বা আনুপাতিক রিফান্ড পাবেন।",
            "লাইভ ডিপ্লয়মেন্টের পর: ক্লায়েন্টের ডোমেইনে সম্পূর্ণ স্টোরফ্রন্ট/সফটওয়্যার লাইভ ডিপ্লয় ও হস্তান্তর হয়ে যাওয়ার পর কিংবা সোর্স কোড বুঝিয়ে দেওয়ার পর একতরফাভাবে মত পরিবর্তনের কারণে রিফান্ড প্রযোজ্য নয়; তবে আমাদের ফ্রি বাগ-ফিক্স ও সাপোর্ট ওয়ারেন্টি চালু থাকবে।",
          ],
          en: [
            "Pre-kickoff cancellation: Full 100% refund (less any payment gateway processing fee) if cancelled within 24 hours of payment before server provisioning or development work has commenced.",
            "Non-delivery protection: If Banijjo Studio fails to deliver the core capabilities committed in your written scope within a reasonable cure period, you are entitled to a full or proportional refund.",
            "Post-deployment finality: Once a live production instance, admin workspace, or custom codebase has been deployed to the client's domain and handed over, fees are non-refundable for change-of-mind, though full warranty support applies.",
          ],
        },
      },
      {
        id: "non-refundable-items",
        number: "03",
        heading: {
          bn: "তৃতীয় পক্ষের অফেরতযোগ্য খরচ",
          en: "Non-refundable third-party pass-through costs",
        },
        paragraphs: {
          bn: [
            "ক্লায়েন্টের নামে কেনা ডোমেইন রেজিস্ট্রেশন (.com / .com.bd), ক্লাউড ভিপিএস/হোস্টিং বিল, এসএসএল সার্টিফিকেট বা তৃতীয় পক্ষের পেমেন্ট গেটওয়ে/এসএমএস চার্জ সরাসরি সংশ্লিষ্ট ভেন্ডরের কাছে পরিশোধিত হওয়ায় এগুলো রিফান্ডযোগ্য নয়; তবে ডোমেইন ও হোস্টিং অ্যাকাউন্টের পূর্ণ নিয়ন্ত্রণ ক্লায়েন্টকে বুঝিয়ে দেওয়া হবে।",
          ],
          en: [
            "Third-party costs paid directly on the client's behalf—such as domain name registrations, dedicated cloud VPS/server bills, SMS bundles, or payment gateway onboarding fees—are non-refundable by vendors, though full ownership of those accounts is transferred to the client.",
          ],
        },
      },
      {
        id: "refund-timeline-support",
        number: "04",
        heading: {
          bn: "রিফান্ড প্রসেসিং সময় ও আফটার-সেলস ওয়ারেন্টি",
          en: "Refund processing timeline and technical warranty",
        },
        paragraphs: {
          bn: [
            "অনুমোদিত যেকোনো রিফান্ড ৭–১০ কর্মদিবসের মধ্যে যে মাধ্যমে পেমেন্ট করা হয়েছিল (ব্যাংক ট্রান্সফার, বিকাশ বা নগদ) সেই একই মাধ্যমে ফেরত পাঠানো হয়।",
            "প্রতিটি প্রজেক্ট হস্তান্তরের পর প্যাকেজ অনুযায়ী ৩০ থেকে ৯০ দিনের ফ্রি টেকনিক্যাল সাপোর্ট ও বাগ-ফিক্স ওয়ারেন্টি প্রদান করা হয়। রিফান্ড বা সাপোর্ট অনুরোধ জানাতে ইমেইল করুন: info@banijjostudio.com।",
          ],
          en: [
            "Approved refunds are returned within 7–10 business days via the original payment method (bank transfer, bKash, or Nagad).",
            "Every delivered store and software build includes 30 to 90 days of complimentary post-launch technical support and bug-fix warranty depending on your selected plan. Contact info@banijjostudio.com for assistance.",
          ],
        },
      },
    ],
  },

  "cookie-policy": {
    slug: "cookie-policy",
    href: "/cookie-policy/",
    shortLabel: {
      bn: "কুকি ও বিজ্ঞাপন নীতিমালা",
      en: "Cookie & Ad Policy",
    },
    eyebrow: {
      bn: "কুকি ও বিজ্ঞাপন স্বচ্ছতা",
      en: "Cookie & advertising transparency",
    },
    title: {
      bn: "কুকি ও বিজ্ঞাপন নীতিমালা (Cookie & Advertising Policy)",
      en: "Cookie & Advertising Policy",
    },
    summary: {
      bn: "আমাদের ওয়েবসাইটে ব্যবহৃত প্রয়োজনীয়, অ্যানালিটিক্স এবং Google AdSense বিজ্ঞাপন কুকিজ সম্পর্কে বিস্তারিত তথ্য এবং আপনার সম্মতি পরিবর্তনের নিয়ম।",
      en: "Detailed explanation of essential, analytics, and Google AdSense advertising cookies used on banijjostudio.com and how to update your consent choices anytime.",
    },
    effectiveDate: { bn: "১ নভেম্বর ২০২৬", en: "1 November 2026" },
    lastUpdated: { bn: "২৮ নভেম্বর ২০২৬", en: "28 November 2026" },
    sections: [
      {
        id: "what-are-cookies",
        number: "01",
        heading: {
          bn: "কুকিজ ও লোকাল স্টোরেজ কী?",
          en: "What are cookies and browser storage?",
        },
        paragraphs: {
          bn: [
            "কুকিজ ও ব্রাউজার লোকাল স্টোরেজ হলো ছোট টেক্সট ফাইল যা আপনার ডিভাইসে সংরক্ষিত থাকে, যাতে ওয়েবসাইট আপনার ভাষার পছন্দ, কুকি সম্মতির স্ট্যাটাস মনে রাখতে পারে এবং সাইটের ট্রাফিক ও বিজ্ঞাপন সঠিকভাবে পরিচালনা করতে পারে।",
          ],
          en: [
            "Cookies and browser local storage are small text records saved by your browser so a website can remember your language preference, store your privacy consent choice, measure performance, and serve relevant advertisements.",
          ],
        },
      },
      {
        id: "cookie-categories",
        number: "02",
        heading: {
          bn: "আমরা যে ধরনের কুকিজ ব্যবহার করি",
          en: "Categories of cookies we use",
        },
        paragraphs: {
          bn: [
            "স্বচ্ছতার স্বার্থে আমাদের ওয়েবসাইটে ব্যবহৃত কুকিগুলোকে তিনটি স্পষ্ট ভাগে ভাগ করা হয়েছে:",
          ],
          en: [
            "For clarity and control, technologies on banijjostudio.com are grouped into three categories:",
          ],
        },
        bullets: {
          bn: [
            "অত্যাবশ্যকীয় স্টোরেজ (Essential): ওয়েবসাইট সঠিকভাবে লোড হওয়া, বাংলা/ইংরেজি ভাষা পরিবর্তন এবং আপনার কুকি সম্মতির সিদ্ধান্ত (banijjo_cookie_consent_v1) মনে রাখার জন্য ব্যবহৃত হয়।",
            "পারফরম্যান্স ও অ্যানালিটিক্স (Analytics — GTM-PBSZLL7T): কোন পেজ বা থিম ভিজিটররা বেশি দেখছেন এবং লোডিং গতি কেমন তা সমষ্টিগতভাবে বোঝার জন্য ব্যবহৃত হয়।",
            "বিজ্ঞাপন কুকিজ (Advertising — Google AdSense ca-pub-4428299010888936): Google ও এর বিজ্ঞাপন পার্টনারদের মাধ্যমে প্রাসঙ্গিক বিজ্ঞাপন দেখানো, একই বিজ্ঞাপন বারবার দেখানো রোধ করা এবং বিজ্ঞাপনের কার্যকারিতা পরিমাপ করার জন্য ব্যবহৃত হয়।",
          ],
          en: [
            "Strictly necessary storage (Essential): Required for core navigation, viewport rendering, and saving your privacy preference (banijjo_cookie_consent_v1).",
            "Analytics & performance (GTM-PBSZLL7T): Helps us measure aggregate page visits and load performance when analytics consent is granted.",
            "Advertising cookies (Google AdSense ca-pub-4428299010888936): Used by Google and certified ad partners to display ads, cap ad frequency, prevent invalid traffic, and personalize ads where consent is granted.",
          ],
        },
      },
      {
        id: "managing-preferences",
        number: "03",
        heading: {
          bn: "কুকি পছন্দ পরিবর্তন ও ব্রাউজার কন্ট্রোল",
          en: "Managing your consent preferences",
        },
        paragraphs: {
          bn: [
            "আপনি নিচের ‘কুকি পছন্দ পরিবর্তন করুন’ বাটন অথবা ওয়েবসাইটের ফুটারে থাকা ‘কুকি সেটিংস’ লিংকে ক্লিক করে যেকোনো মুহূর্তে সব কুকি অনুমোদন করতে পারেন অথবা শুধুমাত্র প্রয়োজনীয় (Essential only) মোডে সুইচ করতে পারেন। আমরা Google Consent Mode v2 অনুসরণ করি যাতে আপনার পছন্দ তাৎক্ষণিকভাবে কার্যকর হয়।",
            "এছাড়া আপনি আপনার ব্রাউজারের (Chrome, Safari, Firefox, Edge) সেটিংস থেকে যেকোনো সময় সংরক্ষিত কুকিজ মুছে ফেলতে বা ব্লক করতে পারেন।",
          ],
          en: [
            "You can review or change your choice at any time using the button on this page or the 'Cookie settings' link in our website footer. Switching to 'Essential only' updates Google Consent Mode v2 signals immediately to deny personalized ad and analytics storage.",
            "You may also clear or block cookies directly in your browser settings (Chrome, Safari, Firefox, or Edge) or manage Google ad personalization at https://adssettings.google.com.",
          ],
        },
      },
    ],
  },
};
