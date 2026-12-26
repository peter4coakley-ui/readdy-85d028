import { blogPosts } from "@/pages/blog/data";

export interface RouteSeo {
  title: string;
  description: string;
  keywords: string;
  path: string;
  type: "website" | "article";
  image?: string;
}

/**
 * The single shared image used as the Open Graph / Twitter fallback.
 * It is the same absolute asset already referenced by the site shell.
 */
export const DEFAULT_SEO_IMAGE =
  "https://static.readdy.ai/image/633ccc535a6901131efc564705fde891/0649dfcaf5fb2b4a1d5bb22b79ab1815.jpeg?ogv=s5wfmr";

const postImages = new Map<string, string>(blogPosts.map((p) => [p.slug, p.image]));

const routeSeo: Record<string, RouteSeo> = {
  "/": {
    title: "Golden Coast Doors | Garage Door Installation & Repair Fairfield CA",
    description:
      "Golden Coast Doors provides professional garage door installation, repair, opener service and spring replacement in Fairfield, CA and surrounding areas. Licensed, insured, free estimates.",
    keywords:
      "garage door installation Fairfield CA, garage door repair, garage door opener, spring replacement, licensed insured",
    path: "/",
    type: "website",
  },
  "/about": {
    title: "About Golden Coast Doors | Fairfield Garage Door Company",
    description:
      "Golden Coast Doors is a licensed, insured and family-owned garage door company serving Fairfield, CA and the surrounding Bay Area. Free estimates on every job.",
    keywords:
      "garage door company Fairfield CA, family owned garage door, licensed garage door contractor, Golden Coast Doors",
    path: "/about",
    type: "website",
  },
  "/services": {
    title: "Garage Door Services in Fairfield, CA | Golden Coast Doors",
    description:
      "Garage door installation, repair, opener service, spring replacement and preventive maintenance in Fairfield, CA. Licensed, insured and free estimates on every job.",
    keywords:
      "garage door services Fairfield CA, garage door repair, opener repair, spring replacement, preventive maintenance",
    path: "/services",
    type: "website",
  },
  "/garage-door-spring-replacement-fairfield-ca": {
    title: "Garage Door Spring Replacement in Fairfield, CA | Golden Coast Doors",
    description:
      "Same-day torsion and extension spring replacement in Fairfield, CA. High-cycle springs rated 15,000+ cycles, free estimates, licensed and insured. Call (707) 419-0434.",
    keywords:
      "garage door spring replacement Fairfield CA, broken torsion spring, extension spring repair, same-day garage door service",
    path: "/garage-door-spring-replacement-fairfield-ca",
    type: "website",
  },
  "/projects": {
    title: "Garage Door Projects | Golden Coast Doors, Fairfield CA",
    description:
      "Real garage door installations, spring replacements and repairs completed by Golden Coast Doors across Fairfield, Napa, Sonoma and the Bay Area.",
    keywords:
      "garage door projects Fairfield CA, garage door installation photos, spring replacement work, Golden Coast Doors projects",
    path: "/projects",
    type: "website",
  },
  "/process": {
    title: "Our Process | Golden Coast Doors — Fairfield, CA",
    description:
      "What to expect when you hire Golden Coast Doors: a free estimate, choosing your door, expert installation or repair, then a full walkthrough and testing.",
    keywords:
      "garage door company process, free estimate Fairfield CA, garage door installation steps, Golden Coast Doors",
    path: "/process",
    type: "website",
  },
  "/contact": {
    title: "Contact Golden Coast Doors | Free Garage Door Estimate",
    description:
      "Request a free garage door estimate in Fairfield, CA. Call or text (707) 419-0434, email gcdestimates@gmail.com, or send us the details of your door or repair.",
    keywords:
      "garage door estimate Fairfield CA, contact garage door company, free estimate, Golden Coast Doors phone number",
    path: "/contact",
    type: "website",
  },
  "/faq": {
    title: "Garage Door FAQ | Golden Coast Doors — Fairfield, CA",
    description:
      "Answers to the most common garage door questions from Fairfield, CA homeowners — repair and installation costs, timelines, maintenance, and emergency service.",
    keywords:
      "garage door FAQ Fairfield CA, garage door repair questions, installation timeline, emergency garage door service",
    path: "/faq",
    type: "website",
  },
  "/blog": {
    title: "Garage Door Blog | Golden Coast Doors — Fairfield, CA",
    description:
      "Practical garage door guides from Golden Coast Doors — costs, repairs, maintenance and buying advice for homeowners in Fairfield and the Bay Area.",
    keywords:
      "garage door blog, garage door repair guide, garage door cost guide Fairfield CA, garage door maintenance tips",
    path: "/blog",
    type: "website",
  },
  "/blog/garage-door-installation-cost-fairfield-ca": {
    title: "Garage Door Installation Cost in Fairfield, CA | 2026 Guide",
    description:
      "How much does a new garage door cost in Fairfield, CA? Golden Coast Doors breaks down 2026 installation prices by material, size, and extras.",
    keywords:
      "garage door installation cost Fairfield CA, new garage door price, 2026 garage door cost, garage door installation",
    path: "/blog/garage-door-installation-cost-fairfield-ca",
    type: "article",
  },
  "/blog/garage-door-repair-cost-fairfield-ca": {
    title: "Garage Door Repair Cost in Fairfield, CA | 2026 Guide",
    description:
      "How much does garage door repair cost in Fairfield, CA? We break down 2026 pricing for spring replacement, opener repair, and cable service.",
    keywords:
      "garage door repair cost Fairfield CA, spring replacement price, opener repair cost, garage door repair near me",
    path: "/blog/garage-door-repair-cost-fairfield-ca",
    type: "article",
  },
  "/blog/garage-door-spring-replacement-cost-fairfield-ca": {
    title: "Garage Door Spring Replacement Cost in Fairfield, CA | 2026 Guide",
    description:
      "How much does garage door spring replacement cost in Fairfield, CA? We break down 2026 pricing for torsion and extension springs, labor, and same-day emergency service from Golden Coast Doors.",
    keywords:
      "garage door spring replacement cost Fairfield CA, torsion spring price, extension spring cost, same-day spring replacement",
    path: "/blog/garage-door-spring-replacement-cost-fairfield-ca",
    type: "article",
  },
  "/blog/garage-door-spring-replacement-fairfield": {
    title: "Garage Door Spring Replacement: What Fairfield Homeowners Need to Know",
    description:
      "Learn the signs of a broken garage door spring, the risks of DIY replacement, and why Fairfield homeowners trust Golden Coast Doors for fast, safe repairs.",
    keywords:
      "garage door spring replacement Fairfield CA, broken garage door spring, spring replacement safety, garage door repair",
    path: "/blog/garage-door-spring-replacement-fairfield",
    type: "article",
  },
  "/blog/garage-door-maintenance-tips": {
    title: "Garage Door Maintenance Tips | Golden Coast Doors",
    description:
      "Expert garage door maintenance tips from Golden Coast Doors. Learn how to keep your garage door running smoothly year-round with these simple DIY steps.",
    keywords:
      "garage door maintenance tips, garage door tune-up, garage door lubrication, garage door balance check",
    path: "/blog/garage-door-maintenance-tips",
    type: "article",
  },
  "/blog/garage-door-wont-close-fairfield-ca": {
    title: "Garage Door Won't Close? Causes & Fixes in Fairfield CA",
    description:
      "Is your garage door refusing to close? Learn the most common causes, quick safety fixes, and when to call a licensed Fairfield garage door pro.",
    keywords:
      "garage door won't close, garage door safety sensor, garage door repair Fairfield CA, garage door reverses",
    path: "/blog/garage-door-wont-close-fairfield-ca",
    type: "article",
  },
  "/blog/garage-door-opener-installation-fairfield-ca": {
    title: "Garage Door Opener Installation Fairfield CA (2026 Guide)",
    description:
      "Smart garage door opener installation and upgrades in Fairfield, CA. Chain vs. belt vs. wall-mount, Wi-Fi, battery backup, and safety sensors explained.",
    keywords:
      "garage door opener installation Fairfield CA, belt drive opener, jackshaft opener, smart garage door opener",
    path: "/blog/garage-door-opener-installation-fairfield-ca",
    type: "article",
  },
  "/blog/how-long-do-garage-doors-last-fairfield-ca": {
    title: "How Long Does a Garage Door Last in Fairfield CA?",
    description:
      "Most garage doors last 15–30 years. Learn the signs yours is near the end, when to repair vs. replace, and what a new door costs in Fairfield CA.",
    keywords:
      "how long does a garage door last, repair vs replace garage door, garage door lifespan, Fairfield CA garage doors",
    path: "/blog/how-long-do-garage-doors-last-fairfield-ca",
    type: "article",
  },
  "/blog/garage-door-noisy-squeaking-causes-fixes-fairfield-ca": {
    title: "Why Is Your Garage Door So Noisy? Causes & Fixes",
    description:
      "Loud, squeaking garage door? Learn the common causes, which noises are dangerous, and when to call a Fairfield CA garage door repair pro.",
    keywords:
      "noisy garage door, squeaking garage door, garage door repair Fairfield CA, garage door rollers and hinges",
    path: "/blog/garage-door-noisy-squeaking-causes-fixes-fairfield-ca",
    type: "article",
  },
  "/blog/new-garage-door-cost-fairfield-ca": {
    title: "New Garage Door Cost in Fairfield CA: 2026 Guide",
    description:
      "What does a new garage door cost in Fairfield, CA? See 2026 pricing by material and style, plus installation, opener, and repair costs.",
    keywords:
      "new garage door cost Fairfield CA, garage door prices 2026, garage door replacement cost, garage door styles",
    path: "/blog/new-garage-door-cost-fairfield-ca",
    type: "article",
  },
  "/blog/garage-door-spring-replacement": {
    title: "Garage Door Spring Replacement in Fairfield, CA",
    description:
      "Broken garage door spring? Learn the warning signs, typical replacement costs, and why spring replacement is a job best left to Fairfield CA pros.",
    keywords:
      "garage door spring replacement, broken spring signs, torsion spring repair, garage door repair Fairfield CA",
    path: "/blog/garage-door-spring-replacement",
    type: "article",
  },
  "/blog/garage-door-materials-comparison": {
    title: "Garage Door Materials: Steel vs Wood vs Aluminum vs Glass",
    description:
      "Compare steel, wood, aluminum and full-view glass garage doors — durability, maintenance and cost — and how to pick the right one for a Fairfield, CA home.",
    keywords:
      "garage door materials, steel vs wood garage door, aluminum garage door, full-view glass garage door",
    path: "/blog/garage-door-materials-comparison",
    type: "article",
  },
  "/blog/garage-door-off-track-fairfield-ca": {
    title: "Garage Door Off Track in Fairfield, CA: What to Do",
    description:
      "Why garage doors come off track, what to do in the first few minutes, and how a Fairfield garage door pro safely gets the door back on track.",
    keywords:
      "garage door off track Fairfield CA, garage door off track repair, garage door came off track, garage door repair near me",
    path: "/blog/garage-door-off-track-fairfield-ca",
    type: "article",
  },
  "/blog/garage-door-security-fairfield-ca": {
    title: "Garage Door Security in Fairfield, CA",
    description:
      "The weak points a burglar actually looks for, which upgrades help and which do not, and how to audit your garage door in ten minutes.",
    keywords:
      "garage door security Fairfield CA, garage door security upgrades, emergency release security, rolling code opener",
    path: "/blog/garage-door-security-fairfield-ca",
    type: "article",
  },
  "/blog/garage-door-wont-open-fairfield-ca": {
    title: "Garage Door Won't Open in Fairfield, CA: Causes & Fixes",
    description:
      "Garage door won't open? Learn the common causes — broken spring, opener trouble, remotes and sensors — what to try safely first, and when to call a Fairfield, CA pro.",
    keywords:
      "garage door won't open Fairfield CA, garage door opener troubleshooting, broken garage door spring, garage door repair",
    path: "/blog/garage-door-wont-open-fairfield-ca",
    type: "article",
  },
  "/blog/garage-door-weather-seal-fairfield-ca": {
    title: "Garage Door Weather Seal Replacement in Fairfield, CA",
    description:
      "How Fairfield homeowners spot a failing garage door weather seal, what it lets in during the rainy season, and when to replace it before winter.",
    keywords:
      "garage door weather seal replacement Fairfield CA, garage door bottom seal, garage door threshold seal, rainy season garage door",
    path: "/blog/garage-door-weather-seal-fairfield-ca",
    type: "article",
  },
  "/blog/garage-door-insulation-fairfield-ca": {
    title: "Garage Door Insulation in Fairfield, CA: Is It Worth It?",
    description:
      "Does garage door insulation help with Fairfield heat? What R-value means for an attached garage, which doors can be insulated, and when it pays off.",
    keywords:
      "garage door insulation Fairfield CA, insulated garage door, garage door R-value, attached garage heat",
    path: "/blog/garage-door-insulation-fairfield-ca",
    type: "article",
  },
  "/blog/garage-door-styles-fairfield-ca": {
    title: "Garage Door Styles in Fairfield, CA: Which Fits Your Home?",
    description:
      "Carriage house, raised panel, full-view or custom wood? How Fairfield homeowners choose a garage door style for their house, HOA and climate.",
    keywords:
      "garage door styles in Fairfield CA, carriage house garage door, raised panel garage door, full-view glass garage door, custom wood garage door",
    path: "/blog/garage-door-styles-fairfield-ca",
    type: "article",
  },
  "/blog/how-to-choose-garage-door-company-fairfield": {
    title: "How to Choose a Garage Door Company in Fairfield, CA",
    description:
      "Licensing, insurance, written estimates, spring ratings and warranty — what to check before you hire a garage door company in Fairfield, CA.",
    keywords:
      "garage door company Fairfield CA, how to choose a garage door company, garage door repair company near me, licensed and insured garage door contractor",
    path: "/blog/how-to-choose-garage-door-company-fairfield",
    type: "article",
  },
  "/blog/garage-door-panel-replacement-vs-new-door-fairfield-ca": {
    title: "Garage Door Panel Replacement vs. a New Door",
    description:
      "When a damaged garage door panel can be replaced on its own, when it is time for a whole new door, and what to check before you decide in Fairfield.",
    keywords:
      "garage door panel replacement Fairfield CA, garage door panel vs new door, damaged garage door section, garage door repair Fairfield CA",
    path: "/blog/garage-door-panel-replacement-vs-new-door-fairfield-ca",
    type: "article",
  },
  "/blog/broken-garage-door-cable-fairfield-ca": {
    title: "Snapped Garage Door Cable in Fairfield, CA: What to Do",
    description:
      "A snapped or frayed garage door cable is dangerous to fix yourself. What causes it, what to do right now, and how our crew replaces it.",
    keywords:
      "broken garage door cable Fairfield CA, snapped garage door cable, frayed garage door cable, garage door cable replacement",
    path: "/blog/broken-garage-door-cable-fairfield-ca",
    type: "article",
  },
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const withoutQuery = pathname.split("?")[0].split("#")[0];
  const trimmed = withoutQuery.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function getRouteSeo(pathname: string): RouteSeo | null {
  const path = normalizePath(pathname);
  const entry = routeSeo[path];
  if (!entry) return null;

  return {
    ...entry,
    path,
    image: entry.image || postImages.get(path) || DEFAULT_SEO_IMAGE,
  };
}