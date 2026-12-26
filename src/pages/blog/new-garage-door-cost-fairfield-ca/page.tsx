import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post = blogPosts[9];

const faqs = [
  {
    q: "How much does a new garage door cost in Fairfield, CA?",
    a: "Most single-car doors installed in Fairfield run roughly $1,100 to $2,500, and double-car doors typically land between $1,800 and $4,500. Premium materials like wood or full-view glass can push a double door past $6,000. Those figures include the door, hardware, and professional installation.",
  },
  {
    q: "Does the price include installation and removal of the old door?",
    a: "A written quote should spell this out. At Golden Coast Doors, our install pricing includes hauling away and disposing of the old door and fine-tuning the new one before we leave, so there are no surprise line items at the end.",
  },
  {
    q: "How much extra is a new garage door opener?",
    a: "A quality opener with installation usually adds about $350 to $800 depending on the type and features. A basic chain-drive unit sits at the low end, while a quiet belt-drive or wall-mount opener with Wi-Fi and battery backup sits at the high end.",
  },
  {
    q: "Is it cheaper to repair my garage door or replace it?",
    a: "As a rule of thumb, if a repair costs more than about a third of what a new door would run — or if the door is over 15 years old with repeat problems — replacement usually gives you better long-term value. We'll always give you an honest repair-vs-replace recommendation before any work begins.",
  },
];

export default function NewGarageDoorCostPost() {
  return (
    <div className="bg-crest-cream">
      <JsonLd
        data={buildBlogPostSchema({
          slug: post.slug,
          headline: post.title,
          description: post.description,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
          image: post.image,
        })}
      />
      <JsonLd data={buildFaqSchema(faqs)} />

      <Navbar />
      <main>
        {/* Article header */}
        <section className="relative bg-crest-deep pt-32 md:pt-40 pb-16 md:pb-20 overflow-hidden">
          <div
            className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full opacity-20"
            style={{ background: "radial-gradient(circle, #E5A812 0%, transparent 70%)" }}
          />
          <div className="relative px-6 md:px-12 max-w-4xl">
            <FadeUp>
              <nav className="flex items-center gap-2 text-xs md:text-sm text-white/55 mb-8 flex-wrap">
                <Link to="/" className="hover:text-crest-lime cursor-pointer whitespace-nowrap">
                  Home
                </Link>
                <i className="ri-arrow-right-s-line text-white/40"></i>
                <Link to="/blog" className="hover:text-crest-lime cursor-pointer whitespace-nowrap">
                  Blog
                </Link>
                <i className="ri-arrow-right-s-line text-white/40"></i>
                <span className="text-white whitespace-nowrap">New Door Cost</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Cost Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                How Much Does a New Garage Door Cost in Fairfield, CA?
              </h1>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-7 text-sm text-white/60">
                <span className="inline-flex items-center gap-2">
                  <span className="w-8 h-8 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep">
                    <i className="ri-building-line"></i>
                  </span>
                  Golden Coast Doors
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <i className="ri-calendar-line text-crest-lime"></i>
                  October 6, 2026
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <i className="ri-time-line text-crest-lime"></i>
                  8 min read
                </span>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* Article body */}
        <article className="bg-crest-cream py-14 md:py-20">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-8">
                <FadeUp>
                  <img
                    src={post.image}
                    alt="New garage door cost in Fairfield, CA by Golden Coast Doors"
                    title="New Garage Door Cost Fairfield CA — Golden Coast Doors"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      If you're shopping for a new garage door in Fairfield, you've probably
                      noticed the prices vary a lot — and that can make it hard to know what's
                      fair. The truth is the <strong>cost of a new garage door</strong> depends on
                      the material, size, and features you pick, plus what it takes to install it
                      on your home. In this guide, we'll walk through real 2026 pricing so you can
                      budget with confidence and spot a fair quote when you see one.
                    </p>
                  </div>
                </FadeUp>

                {/* Typical cost range */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Typical Cost Range in Fairfield, CA (Including Installation)
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    For most homes in Fairfield and the surrounding Bay Area, these are the
                    ranges you can expect for a <strong>garage door installation cost</strong>,
                    door and labor included:
                  </p>
                  <div className="mt-6 overflow-hidden rounded-lg border border-black/5 bg-white">
                    <div className="grid grid-cols-2 bg-crest-deep text-crest-lime text-xs font-semibold tracking-wide px-5 py-3">
                      <span>Door Type</span>
                      <span className="text-right">Installed Range</span>
                    </div>
                    {[
                      ["Single car (8–9 ft wide)", "$1,100 – $2,500"],
                      ["Double car (16 ft wide)", "$1,800 – $4,500"],
                      ["Premium wood / full-view glass", "$4,000 – $8,000+"],
                      ["Insulated double car", "$2,400 – $5,200"],
                    ].map(([label, price]) => (
                      <div
                        key={label}
                        className="grid grid-cols-2 px-5 py-4 border-t border-black/5 text-sm"
                      >
                        <span className="text-crest-deep/80">{label}</span>
                        <span className="text-right font-semibold text-crest-deep">{price}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    These numbers are the total you'd pay — the door itself, the hardware, and
                    professional installation. Keep in mind that a quality door installed right
                    will far outlast a cheap one that's hung poorly.
                  </p>
                </FadeUp>

                {/* By material */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    How the Price Varies by Material
                  </h2>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Steel",
                        "The most popular and affordable choice. Steel doors are strong, low-maintenance, and available in many finishes. A steel double door typically runs $1,800 to $3,500 installed.",
                      ],
                      [
                        "Aluminum",
                        "Lightweight and rust-resistant, aluminum is often used for full-view glass doors. Prices vary widely depending on glass type, commonly $3,000 to $7,000 installed.",
                      ],
                      [
                        "Wood",
                        "Beautiful and high-end, wood offers natural warmth, but it needs regular staining and sealing to stand up to the elements. Expect $3,500 to $8,000 installed.",
                      ],
                      [
                        "Composite",
                        "Engineered composite mimics the look of wood without the upkeep, resisting moisture and warping. It usually lands between wood and steel, around $2,600 to $5,500 installed.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* By style and insulation */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Size, Style, and Insulation
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Beyond material, a few choices move the number up or down:
                  </p>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      [
                        "Single vs. double car",
                        "A double door uses roughly twice the material of a single, so it costs significantly more — but it's often cheaper than two separate single doors.",
                      ],
                      [
                        "Insulated vs. non-insulated",
                        "Insulation adds cost up front but quiets the door, strengthens each panel, and helps regulate your garage temperature year-round.",
                      ],
                      [
                        "Windows and glass",
                        "Adding windows or upgrading to a full-view glass door increases both the material cost and the installation time.",
                      ],
                      [
                        "Custom sizes and finishes",
                        "Non-standard sizes, premium paint colors, and custom panel designs all raise the price and can extend the lead time to several weeks.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* What drives the price */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What Drives the Final Price
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    When you get <strong>garage door prices in Fairfield, CA</strong>, the quote
                    usually reflects these factors:
                  </p>
                  <div className="mt-5 space-y-3">
                    {[
                      "Door size — a wider, taller opening simply uses more material.",
                      "Insulation rating — higher R-values cost more but perform better.",
                      "Hardware and springs — upgraded torsion springs and heavy-duty rollers add durability.",
                      "Opener — a new opener is usually a separate line item (see below).",
                      "Old-door removal and disposal — hauling away the old door is real labor and a disposal fee.",
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-4 bg-white border border-black/5 rounded-lg p-5">
                        <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep text-sm font-semibold">
                          {i + 1}
                        </span>
                        <p className="text-crest-deep/75 text-sm leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Opener add-on */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Add-On: A New Garage Door Opener
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    If your existing opener is old or mismatched to the new door, most homeowners
                    replace it at the same time. A new opener with installation typically adds:
                  </p>
                  <div className="mt-5 overflow-hidden rounded-lg border border-black/5 bg-white">
                    <div className="grid grid-cols-2 bg-crest-deep text-crest-lime text-xs font-semibold tracking-wide px-5 py-3">
                      <span>Opener Type</span>
                      <span className="text-right">Installed Range</span>
                    </div>
                    {[
                      ["Chain-drive (basic)", "$350 – $500"],
                      ["Belt-drive (quiet)", "$480 – $700"],
                      ["Wall-mount / jackshaft", "$550 – $800"],
                      ["Smart Wi-Fi with battery backup", "+$100 – $200"],
                    ].map(([label, price]) => (
                      <div
                        key={label}
                        className="grid grid-cols-2 px-5 py-4 border-t border-black/5 text-sm"
                      >
                        <span className="text-crest-deep/80">{label}</span>
                        <span className="text-right font-semibold text-crest-deep">{price}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    You can read more about the different types and features in our{" "}
                    <Link
                      to="/blog/garage-door-opener-installation-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door opener installation guide
                    </Link>
                    .
                  </p>
                </FadeUp>

                {/* Repair vs replace */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    When Repair Is the Better Call Than Replacement
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A new door isn't always the right answer. If your door is structurally sound
                    and you're only dealing with a worn part, a targeted{" "}
                    <Link
                      to="/blog/garage-door-repair-cost-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door repair
                    </Link>{" "}
                    is far cheaper. Repair usually makes more sense when:
                  </p>
                  <div className="mt-5 space-y-3">
                    {[
                      "The panels are in good shape and only a spring, cable, or roller has failed.",
                      "A broken spring is the only problem — our spring replacement cost is a fraction of a new door.",
                      "The door is under 15 years old and hasn't had repeat issues.",
                      "The repair cost comes in below roughly a third of replacement pricing.",
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-4 bg-white border border-black/5 rounded-lg p-5">
                        <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crest-deep text-crest-lime">
                          <i className="ri-check-line"></i>
                        </span>
                        <p className="text-crest-deep/75 text-sm leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    On the flip side, if the door is rusted through, dented across multiple
                    panels, or over 15 years old with recurring breakdowns, replacement is usually
                    the smarter long-term spend. Our team can walk you through both sides honestly
                    — see our full range of{" "}
                    <Link
                      to="/services"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door services
                    </Link>
                    , including{" "}
                    <Link
                      to="/blog/garage-door-spring-replacement-fairfield"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      spring replacement
                    </Link>
                    .
                  </p>
                </FadeUp>

                {/* FAQ */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Frequently Asked Questions
                  </h2>
                  <div className="mt-5 space-y-3">
                    {faqs.map((f) => (
                      <div key={f.q} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-base md:text-lg text-crest-deep">
                          {f.q}
                        </h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{f.a}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* CTA */}
                <FadeUp>
                  <div className="mt-12 bg-crest-deep rounded-xl p-8 md:p-10">
                    <h2 className="font-display text-2xl md:text-3xl text-white">
                      Get an exact quote for your home
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Every home is a little different, so the best way to know your real cost is
                      a free on-site estimate. Golden Coast Doors serves Fairfield, Vacaville,
                      Napa, Vallejo, and the surrounding Bay Area with honest pricing and no
                      pressure.
                    </p>
                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                      <Link
                        to="/contact"
                        className="inline-flex items-center justify-center gap-2 bg-crest-lime text-crest-deep px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-limeSoft transition-colors"
                      >
                        Get a Free Estimate
                        <i className="ri-arrow-right-up-line"></i>
                      </Link>
                      <a
                        href="tel:7074190434"
                        className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-white/10 transition-colors"
                      >
                        <i className="ri-phone-fill"></i>
                        (707) 419-0434
                      </a>
                    </div>
                  </div>
                </FadeUp>
              </div>

              {/* Sidebar */}
              <aside className="lg:col-span-4">
                <FadeUp>
                  <div className="sticky top-28 space-y-6">
                    <div className="bg-white rounded-xl border border-black/5 p-6">
                      <h3 className="font-display text-lg text-crest-deep">More from the blog</h3>
                      <div className="mt-4 space-y-4">
                        {blogPosts
                          .filter((p) => p.slug !== post.slug)
                          .map((p) => (
                            <Link
                              key={p.slug}
                              to={p.slug}
                              className="group flex items-center gap-3 cursor-pointer"
                            >
                              <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime shrink-0">
                                <i className="ri-article-line"></i>
                              </span>
                              <span className="text-sm text-crest-deep/80 group-hover:text-crest-deep leading-snug">
                                {p.title}
                              </span>
                            </Link>
                          ))}
                      </div>
                    </div>

                    <div className="bg-crest-lime rounded-xl p-6 text-crest-deep">
                      <h3 className="font-display text-lg">Need help now?</h3>
                      <p className="text-crest-deep/80 text-sm mt-2 leading-relaxed">
                        Call or text us and we will help you figure out exactly what your
                        door needs — before anything is booked.
                      </p>
                      <a
                        href="tel:7074190434"
                        className="mt-4 inline-flex items-center gap-2 bg-crest-deep text-crest-lime px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap"
                      >
                        <i className="ri-phone-fill"></i>
                        (707) 419-0434
                      </a>
                    </div>
                  </div>
                </FadeUp>
              </aside>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}