import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildFaqSchema } from "@/components/seo/schemas";

const headerImage =
  "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/9512ae81-9f09-4d67-ba8d-ff53acfe3f87_compressed_goldencoastdoors_1760120105_3740481005712204798_77481360146.webp";

type Faq = {
  id: string;
  q: string;
  a: string;
  link?: { phrase: string; to: string };
  related?: { label: string; to: string }[];
};

const groups: { title: string; caption: string; icon: string; items: Faq[] }[] = [
  {
    title: "Pricing & Cost",
    caption: "What homeowners ask most before booking anything.",
    icon: "ri-price-tag-3-line",
    items: [
      {
        id: "repair-cost",
        q: "How much does a garage door repair cost?",
        a: "For most Fairfield homes, a simple repair — a sensor realignment, a roller swap, or a single panel — runs about $150 to $350. Bigger jobs cost more: a broken torsion spring typically lands between $200 and $400 installed, and a snapped cable or an off-track repair usually falls in the $250 to $600 range. The final price depends on your door type, the parts needed, and whether it's an emergency call. We always give you a clear, no-pressure quote before any work begins.",
        link: {
          phrase: "a broken torsion spring",
          to: "/garage-door-spring-replacement-fairfield-ca",
        },
        related: [{ label: "See all repair services", to: "/services" }],
      },
      {
        id: "new-door-cost",
        q: "How much does a new garage door cost?",
        a: "A standard single-car steel door installed generally runs about $1,000 to $1,800, while a two-car door usually ranges from $1,800 to $3,500 depending on size, insulation, and style. Premium options like wood or full-view glass can run $4,000 and up. That price includes removing and hauling away your old door. We offer free in-home estimates so you know the exact cost for your opening before you decide.",
      },
    ],
  },
  {
    title: "Repairs & Troubleshooting",
    caption: "When something isn't working the way it should.",
    icon: "ri-tools-line",
    items: [
      {
        id: "wont-open-close",
        q: "Why won't my garage door open or close?",
        a: "The most common causes are misaligned or blocked safety sensors, a worn or broken spring, a dead remote battery, or an obstruction in the track. If the door won't close, check the sensors first — they're the usual culprit. If it won't open at all, a broken spring or a failing opener is more likely. We can often diagnose it over the phone and get a technician out the same day.",
        related: [
          { label: "Garage door repair", to: "/services" },
          { label: "Book a free estimate", to: "/contact" },
        ],
      },
      {
        id: "opener-repair",
        q: "Do you repair garage door openers?",
        a: "Absolutely. We repair and install every major brand, including LiftMaster, Chamberlain, Genie, and Craftsman. That covers belt-drive, chain-drive, screw-drive, and wall-mount (jackshaft) openers, plus smart Wi-Fi models. We also handle remote and keypad programming, safety sensor alignment, and battery-backup upgrades.",
        related: [{ label: "Opener service details", to: "/services" }],
      },
      {
        id: "emergency",
        q: "Do you offer emergency or same-day garage door repair?",
        a: "Yes. A door that's stuck open or off the track is a security problem, so we prioritize emergency calls and aim to reach you the same day whenever possible. Broken springs, snapped cables, and doors stuck open are all treated as urgent. Call or text (707) 419-0434 and we'll tell you our soonest available time right away.",
        related: [{ label: "Contact us now", to: "/contact" }],
      },
    ],
  },
  {
    title: "Installation & Maintenance",
    caption: "What to expect before, during, and after the work.",
    icon: "ri-home-gear-line",
    items: [
      {
        id: "install-time",
        q: "How long does a garage door installation take?",
        a: "Most standard residential installs are finished in four to six hours. If your opening needs extra work — new framing, a different track configuration, or a fresh opener — plan on a full day. Custom doors that have to be built to your measurements take longer to order (often four to eight weeks) but install just as quickly once they arrive.",
      },
      {
        id: "service-frequency",
        q: "How often should I have my garage door serviced?",
        a: "Once a year is the sweet spot for most homes. An annual tune-up — lubrication, balance check, hardware inspection, and safety sensor testing — keeps the door quiet and catches small problems before they turn into expensive ones. If your door gets heavy daily use, or you live close to the coast where salty air is hard on metal, twice a year is even better.",
        related: [{ label: "Free estimates", to: "/contact" }],
      },
      {
        id: "door-types",
        q: "What types of garage doors do you install?",
        a: "We install and service all the major styles — traditional raised-panel, modern flush, carriage house, and full-view glass. On materials, we work with steel, aluminum, wood, and composite doors in standard and custom sizes. Whether you want an insulated door for a quiet, energy-efficient garage or a statement full-view door for curb appeal, we'll help you find the right fit.",
        related: [{ label: "Browse our services", to: "/services" }],
      },
    ],
  },
];

const allFaqs = groups.flatMap((g) => g.items.map((f) => ({ q: f.q, a: f.a })));

function renderAnswer(f: Faq) {
  if (!f.link) return f.a;
  const idx = f.a.indexOf(f.link.phrase);
  if (idx === -1) return f.a;
  return (
    <>
      {f.a.slice(0, idx)}
      <Link
        to={f.link.to}
        className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
      >
        {f.link.phrase}
      </Link>
      {f.a.slice(idx + f.link.phrase.length)}
    </>
  );
}

export default function FaqPage() {
  const [openId, setOpenId] = useState<string | null>("repair-cost");

  const toggle = (id: string) => setOpenId((v) => (v === id ? null : id));

  return (
    <div className="bg-crest-cream">
      <JsonLd data={buildFaqSchema(allFaqs)} />

      <Navbar />
      <main>
        <PageHeader
          eyebrow="Questions & Answers"
          title={
            <>
              Garage door questions,
              <br />
              <span className="text-crest-lime">answered honestly.</span>
            </>
          }
          description="The things homeowners in Fairfield and across Solano County ask us most — pricing, timelines, repairs, and maintenance — all in plain language."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "FAQ" },
          ]}
          meta={[
            { label: "Questions answered", value: "8" },
            { label: "Free estimates", value: "Always" },
            { label: "Same-day service", value: "Available" },
            { label: "Licensed & insured", value: "Yes" },
          ]}
          accentImage={headerImage}
        />

        {/* FAQ groups */}
        <section className="bg-crest-cream py-16 md:py-20">
          <div className="px-6 md:px-12 space-y-14">
            {groups.map((group, gi) => (
              <div key={group.title}>
                <FadeUp>
                  <div className="flex items-start gap-4 mb-6">
                    <span className="w-12 h-12 flex items-center justify-center rounded-lg bg-crest-deep text-crest-lime shrink-0">
                      <i className={`${group.icon} text-xl`}></i>
                    </span>
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold tracking-widest text-crest-deep/50">
                          0{gi + 1}
                        </span>
                        <span className="w-6 h-px bg-crest-deep/25" />
                      </div>
                      <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-1 leading-tight">
                        {group.title}
                      </h2>
                      <p className="text-crest-deep/60 text-sm mt-1.5">
                        {group.caption}
                      </p>
                    </div>
                  </div>
                </FadeUp>

                <div className="space-y-3">
                  {group.items.map((f) => {
                    const isOpen = openId === f.id;
                    return (
                      <FadeUp key={f.id}>
                        <div
                          className={`bg-white rounded-lg border transition-colors ${
                            isOpen ? "border-crest-lime" : "border-black/5"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => toggle(f.id)}
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-4 text-left px-5 md:px-6 py-5 cursor-pointer"
                          >
                            <h3 className="font-display text-base md:text-lg text-crest-deep leading-snug">
                              {f.q}
                            </h3>
                            <span
                              className={`w-8 h-8 flex items-center justify-center rounded-full shrink-0 transition-colors ${
                                isOpen
                                  ? "bg-crest-lime text-crest-deep"
                                  : "bg-crest-cream text-crest-deep"
                              }`}
                            >
                              <i
                                className={`text-base ${
                                  isOpen
                                    ? "ri-subtract-line"
                                    : "ri-add-line"
                                }`}
                              ></i>
                            </span>
                          </button>

                          <div
                            className={`grid transition-all duration-300 ease-out ${
                              isOpen
                                ? "grid-rows-[1fr] opacity-100"
                                : "grid-rows-[0fr] opacity-0"
                            }`}
                          >
                            <div className="overflow-hidden">
                              <div className="px-5 md:px-6 pb-5 md:pb-6">
                                <p className="text-crest-deep/75 text-sm md:text-base leading-relaxed">
                                  {renderAnswer(f)}
                                </p>
                                {f.related && f.related.length > 0 && (
                                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4">
                                    {f.related.map((r) => (
                                      <Link
                                        key={r.label}
                                        to={r.to}
                                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-crest-deep hover:text-crest-lime cursor-pointer whitespace-nowrap transition-colors"
                                      >
                                        {r.label}
                                        <i className="ri-arrow-right-up-line"></i>
                                      </Link>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </FadeUp>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Help strip */}
        <section className="bg-white py-16 md:py-20 border-t border-black/5">
          <div className="px-6 md:px-12">
            <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-5" stagger={0.08}>
              {[
                {
                  icon: "ri-phone-line",
                  title: "Call or Text",
                  value: "(707) 419-0434",
                  href: "tel:7074190434",
                  note: "Fastest way to get an answer.",
                },
                {
                  icon: "ri-mail-send-line",
                  title: "Email Us",
                  value: "gcdestimates@gmail.com",
                  href: "mailto:gcdestimates@gmail.com",
                  note: "We reply the same day.",
                },
                {
                  icon: "ri-instagram-line",
                  title: "Instagram",
                  value: "@goldencoastdoors",
                  href: "https://www.instagram.com/goldencoastdoors/",
                  note: "See our latest installs.",
                },
              ].map((c) => (
                <StaggerItem key={c.title}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      c.href.startsWith("http")
                        ? "noopener noreferrer nofollow"
                        : undefined
                    }
                    className="h-full block bg-crest-cream border border-black/5 hover:border-crest-lime transition-colors rounded-lg p-6 cursor-pointer"
                  >
                    <span className="w-11 h-11 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime">
                      <i className={`${c.icon} text-xl`}></i>
                    </span>
                    <div className="text-xs text-crest-deep/55 uppercase tracking-wider mt-4">
                      {c.title}
                    </div>
                    <div className="font-display text-lg text-crest-deep mt-1">
                      {c.value}
                    </div>
                    <p className="text-crest-deep/60 text-sm mt-1">{c.note}</p>
                  </a>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-crest-deep py-14 border-t border-white/5">
          <FadeUp>
            <div className="px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl md:text-3xl text-white">
                  Still have a question?
                </h2>
                <p className="text-white/65 mt-2 max-w-2xl">
                  Give us a call or send a message. We will take the time to
                  answer honestly — no pressure, no upsell.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:7074190434"
                  className="inline-flex items-center gap-2 bg-crest-lime text-crest-deep px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-limeSoft transition-colors"
                >
                  <i className="ri-phone-fill"></i>
                  (707) 419-0434
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-white/10 transition-colors"
                >
                  Get a Free Estimate
                  <i className="ri-arrow-right-up-line"></i>
                </Link>
              </div>
            </div>
          </FadeUp>
        </section>
      </main>
      <Footer />
    </div>
  );
}