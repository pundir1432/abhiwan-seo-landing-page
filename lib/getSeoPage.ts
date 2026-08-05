import seoPagesData from "@/data/seoPages.json";

export interface SeoPageData {
  slug: string;
  category: string;
  industry?: string;
  city: string;
  meta: {
    title: string;
    description: string;
    keywords?: string;
    canonical?: string;
  };
  hero: {
    chapter?: string;
    subtitle?: string;
    title: string;
    highlightText?: string;
    description: string;
    image?: string;
    bullets?: string[];
    cta?: {
      text: string;
      link: string;
    };
  };
  brandLogos?: Array<{ src: string; alt: string; isPhilips?: boolean }>;
  digitalShift?: {
    chapter?: string;
    subtitle?: string;
    title?: string;
    highlightText?: string;
    content?: string[];
    image?: string;
  };
  whyItMatters?: {
    chapter?: string;
    subtitle?: string;
    title?: string;
    description?: string;
    items?: Array<{ num: string; title: string; desc: string }>;
  };
  howWeBuildIt?: {
    chapter?: string;
    subtitle?: string;
    title?: string;
    steps?: Array<{ num: string; title: string; desc: string; active?: boolean }>;
  };
  theImpact?: {
    chapter?: string;
    subtitle?: string;
    title?: string;
    description?: string;
  };
  whyChooseAbhiwan?: {
    chapter?: string;
    subtitle?: string;
    title?: string;
    cards?: Array<{ num: string; title: string; desc: string }>;
  };
  selectedWork?: {
    chapter?: string;
    subtitle?: string;
    title?: string;
    description?: string;
  };
  testimonials?: Array<{
    name: string;
    role?: string;
    location?: string;
    text: string;
  }>;
  faqs?: Array<{
    q: string;
    a: string;
  }>;
}

export const SUPPORTED_CITIES = [
  "noida",
  "delhi",
  "mumbai",
  "bengaluru",
  "bangalore",
  "hyderabad",
  "gurgaon",
  "gurugram",
  "pune",
  "chennai",
  "kolkata",
  "ahmedabad",
  "jaipur",
  "chandigarh",
  "india",
  "london",
  "dubai",
  "california",
  "ca",
  "new-york",
  "san-francisco",
  "singapore"
];

export const SUPPORTED_CATEGORIES = [
  "telegram-game-development",
  "virtual-reality",
  "augmented-reality",
  "game-development",
  "web-development",
  "app-development",
  "blockchain-development",
  "adver-gaming",
  "esports-games",
  "3d-game-art",
  "3d-product-modelling",
  "digital-twin",
  "interactive-kiosks",
  "ai-ml",
  "digital-marketing"
];

export function isSupportedCity(city: string): boolean {
  if (!city) return false;
  const normalized = city.toLowerCase().trim().replace(/\s+/g, "-");
  return SUPPORTED_CITIES.includes(normalized);
}

function formatTitleCase(str: string): string {
  return str
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function getSeoPage(slugPath: string): SeoPageData | null {
  const pages = seoPagesData as Record<string, SeoPageData>;

  // 1. Direct exact lookup from JSON
  if (pages[slugPath]) {
    return pages[slugPath];
  }

  // 2. Normalized lookup from JSON
  const normalizedSlug = slugPath.toLowerCase().trim();
  if (pages[normalizedSlug]) {
    return pages[normalizedSlug];
  }

  // 3. Dynamic Auto-Generator for validated Category/City combinations
  const parts = normalizedSlug.split("/").filter(Boolean);
  if (parts.length >= 2) {
    const rawCategory = parts[0];
    const rawCity = parts[parts.length - 1];
    const rawIndustry = parts.length > 2 ? parts[1] : undefined;

    // Strict validation: Reject unsupported cities or malformed city names
    if (!isSupportedCity(rawCity)) {
      return null;
    }

    const category = formatTitleCase(rawCategory);
    const city = formatTitleCase(rawCity);
    const industry = rawIndustry ? formatTitleCase(rawIndustry) : undefined;

    const titleSubject = industry
      ? `${category} for ${industry} in`
      : `${category} Services in`;

    return {
      slug: slugPath,
      category: rawCategory,
      industry: rawIndustry,
      city: rawCity,
      meta: {
        title: `${category}${industry ? ` for ${industry}` : ""} in ${city} - Abhiwan Technology`,
        description: `High-performance ${category} solutions for businesses in ${city}. Boost digital engagement with Abhiwan Technology.`,
        keywords: `${category} ${city}, ${category} solutions, Abhiwan Technology ${city}`,
        canonical: `https://www.abhiwan.com/${slugPath}`,
      },
      hero: {
        chapter: "CHAPTER 01",
        subtitle: category.toUpperCase(),
        title: titleSubject,
        highlightText: city,
        description: `Businesses in ${city} are adopting cutting-edge ${category} solutions to engage modern users and drive digital growth.`,
        image: "/images/DigitalShiftimg.png",
        bullets: [
          `Enhances digital engagement for businesses in ${city}.`,
          `Delivers high-performance ${category} experiences.`,
          `Built with enterprise-grade scalable architecture.`,
          `Helps brands stand out in the competitive ${city} market.`,
          `Improves user retention through interactive solutions.`
        ],
        cta: {
          text: "Start a project",
          link: "#contact"
        }
      },
      brandLogos: [
        { src: "/images/logo2 (2).png", alt: "Bajaj Finserv" },
        { src: "/images/logo3.png", alt: "Vaseline" },
        { src: "/images/logo4.png", alt: "Lotus" },
        { src: "/images/logo5.png", alt: "Stripto" },
        { src: "/images/logo6.png", alt: "Coca-Cola" },
        { src: "/images/logo7.png", alt: "Philips", isPhilips: true },
        { src: "/images/logo8.png", alt: "Ogilvy" },
        { src: "/images/logo9.png", alt: "Dainik Jagran" },
        { src: "/images/logo10.png", alt: "Philips", isPhilips: true }
      ],
      digitalShift: {
        chapter: "CHAPTER 02",
        subtitle: "THE DIGITAL SHIFT",
        title: `${category} in`,
        highlightText: city,
        content: [
          `${category} in ${city} is emerging as a powerful strategy for brands to connect with users through immersive digital experiences. As ${city} continues to grow, companies are adopting interactive solutions for engagement.`,
          `Businesses in ${city} are leveraging ${category} to reach users directly and remove traditional friction points in the customer journey.`,
          `For forward-thinking companies in ${city}, this approach opens new opportunities to expand market presence and increase customer retention.`
        ],
        image: "/images/DigitalShiftimg.png"
      },
      whyItMatters: {
        chapter: "CHAPTER 03",
        subtitle: "WHY IT MATTERS",
        title: `Importance of ${category} in ${city}`,
        items: [
          { num: "01", title: "Instant Access", desc: `Enables seamless interaction for users across ${city}.` },
          { num: "02", title: "Higher Engagement", desc: `Increases customer retention with interactive experiences.` },
          { num: "03", title: "Wider Reach", desc: `Helps brands expand reach beyond geographical boundaries.` },
          { num: "04", title: "Cost Efficiency", desc: `Reduces operational overhead compared to physical setups.` }
        ]
      },
      howWeBuildIt: {
        chapter: "CHAPTER 04",
        subtitle: "HOW WE BUILD IT",
        title: `Our ${category} Development Process`,
        steps: [
          { num: "01", title: "Consultation & Scope", desc: `Analyzing goals and target audience in ${city}.`, active: true },
          { num: "02", title: "Architecture & Design", desc: `Designing intuitive UI/UX for ${category}.`, active: false },
          { num: "03", title: "Development & Testing", desc: "Building robust, scalable features.", active: false },
          { num: "04", title: "Deployment & Support", desc: `Launching solutions for users in ${city}.`, active: false }
        ]
      },
      whyChooseAbhiwan: {
        chapter: "CHAPTER 06",
        subtitle: "WHY ABHIWAN",
        title: `Why Choose Abhiwan for ${category}`,
        cards: [
          { num: "01", title: "Proven Expertise", desc: `Delivering high-performance ${category} solutions.` },
          { num: "02", title: "Local Insight", desc: `Deep understanding of business ecosystems in ${city}.` },
          { num: "03", title: "End-to-End Support", desc: "Dedicated engineering team from strategy to rollout." }
        ]
      },
      faqs: [
        {
          q: `Why is ${category} important for businesses in ${city}?`,
          a: `${category} allows companies in ${city} to engage users interactively, increase conversion rates, and stand out in competitive digital markets.`
        },
        {
          q: `How can businesses in ${city} get started with Abhiwan?`,
          a: `Abhiwan provides end-to-end development, architecture, deployment, and ongoing maintenance support.`
        }
      ]
    };
  }

  return null;
}
