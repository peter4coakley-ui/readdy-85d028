const LOGO_URL =
  "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/4778ae0f-a0d4-49eb-967b-809ebca9e7de_compressed_562189456_17847831168576147_2405985881781640461_n.webp";

const IMAGE_URL =
  "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/dcb0183c-da98-4545-9f63-81d732f53098_compressed_goldencoastdoors_1785687731_3954944495313201492_77481360146.webp";

const INSTAGRAM_URL = "https://www.instagram.com/goldencoastdoors/";

function siteOrigin(): string {
  const env = import.meta.env.VITE_SITE_URL as string | undefined;
  if (env) return env.replace(/\/+$/, "");
  if (typeof window !== "undefined") return window.location.origin;
  return "";
}

const SERVICES = [
  "New Door Installation",
  "Garage Door Repair",
  "Opener Installation & Repair",
  "Spring Replacement",
  "Cable & Roller Service",
  "Preventive Maintenance",
];

export function buildLocalBusinessSchema(): Record<string, unknown> {
  const origin = siteOrigin();

  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${origin}/#business`,
    name: "Golden Coast Doors",
    description:
      "Licensed and insured garage door installation, repair, opener service and spring replacement serving Fairfield, CA and the surrounding Bay Area.",
    url: origin,
    telephone: "+1-707-419-0434",
    email: "gcdestimates@gmail.com",
    image: IMAGE_URL,
    logo: {
      "@type": "ImageObject",
      url: LOGO_URL,
    },
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Fairfield",
      addressRegion: "CA",
      postalCode: "94533",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 38.2494,
      longitude: -122.04,
    },
    areaServed: [
      { "@type": "City", name: "Fairfield" },
      { "@type": "City", name: "Vacaville" },
      { "@type": "City", name: "Napa" },
      { "@type": "City", name: "Vallejo" },
      { "@type": "City", name: "Benicia" },
      { "@type": "City", name: "Suisun City" },
    ],
    sameAs: [INSTAGRAM_URL],
    makesOffer: SERVICES.map((name) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name,
      },
    })),
  };
}

export function buildServiceListSchema(
  services: { title: string; summary: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Garage Door Services",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.title,
        description: s.summary,
        provider: {
          "@type": "HomeAndConstructionBusiness",
          name: "Golden Coast Doors",
        },
      },
    })),
  };
}

export function buildFaqSchema(
  faqs: { q: string; a: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export function buildBlogPostSchema(post: {
  slug: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}): Record<string, unknown> {
  const origin = siteOrigin();

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${origin}${post.slug}`,
    },
    headline: post.headline,
    description: post.description,
    ...(post.image ? { image: post.image } : {}),
    datePublished: post.datePublished,
    dateModified: post.dateModified || post.datePublished,
    author: {
      "@type": "Organization",
      name: "Golden Coast Doors",
      url: origin,
    },
    publisher: {
      "@type": "Organization",
      name: "Golden Coast Doors",
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
      },
    },
  };
}

export function buildBlogListSchema(
  posts: { slug: string; headline: string; description: string; datePublished: string }[]
): Record<string, unknown> {
  const origin = siteOrigin();

  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Golden Coast Doors Blog",
    description:
      "Garage door installation, repair, and maintenance guides from Golden Coast Doors in Fairfield, CA.",
    url: `${origin}/blog`,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${origin}${p.slug}`,
      },
      headline: p.headline,
      description: p.description,
      datePublished: p.datePublished,
      author: {
        "@type": "Organization",
        name: "Golden Coast Doors",
      },
      publisher: {
        "@type": "Organization",
        name: "Golden Coast Doors",
        logo: {
          "@type": "ImageObject",
          url: LOGO_URL,
        },
      },
    })),
  };
}

export function buildWebPageSchema(page: {
  type: "AboutPage" | "CollectionPage" | "ContactPage";
  name: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  const origin = siteOrigin();

  return {
    "@context": "https://schema.org",
    "@type": page.type,
    name: page.name,
    description: page.description,
    url: `${origin}${page.path}`,
    isPartOf: {
      "@type": "WebSite",
      name: "Golden Coast Doors",
      url: origin,
    },
    about: {
      "@id": `${origin}/#business`,
    },
    publisher: {
      "@type": "Organization",
      name: "Golden Coast Doors",
      url: origin,
    },
  };
}