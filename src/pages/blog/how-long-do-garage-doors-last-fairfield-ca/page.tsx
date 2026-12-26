import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post = blogPosts[7];

const faqs = [
  {
    q: "How much does a new garage door cost in Fairfield CA?",
    a: "Most single-car doors installed run roughly $1,000 to $2,500, while double-car doors typically land between $1,800 and $5,000 depending on material, insulation, and windows. Premium wood or full-view glass doors cost more. We give a free, no-pressure estimate before any work begins.",
  },
  {
    q: "Can I repair a garage door myself?",
    a: "Only the safest, surface-level tasks — like cleaning tracks, lubricating rollers, or replacing a remote battery. Anything involving springs, cables, or torsion hardware should always be left to a licensed pro, because those parts store enormous tension and can cause serious injury if handled incorrectly.",
  },
  {
    q: "How long does a garage door opener last?",
    a: "Most openers last 10 to 15 years with routine maintenance. If yours is older, running loudly, or struggling to lift the door, an upgrade is usually more cost-effective than repeated repairs.",
  },
  {
    q: "Is it worth replacing a garage door before selling?",
    a: "Often, yes. A new garage door is consistently one of the highest-return home improvements, commonly recouping a large share of its cost at resale — and it dramatically improves curb appeal for buyers driving up to the home.",
  },
];

export default function HowLongDoGarageDoorsLastPost() {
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
                <span className="text-white whitespace-nowrap">Lifespan &amp; Replacement</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Cost Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                How Long Does a Garage Door Last? When to Repair vs. Replace in Fairfield CA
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
                  September 21, 2026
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
                    alt="Garage door lifespan and replacement in Fairfield CA"
                    title="How Long Do Garage Doors Last — Golden Coast Doors Fairfield CA"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      "How long do garage doors last" is one of the first questions we hear from
                      homeowners around Fairfield — and it makes sense. A garage door is a big
                      purchase, and nobody wants to spend money on a full replacement if a repair
                      will buy them another five good years. Here's the honest answer, the signs
                      that matter, and how to decide between repairing and replacing.
                    </p>
                  </div>
                </FadeUp>

                {/* The short answer */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    The Short Answer: Typical Lifespan by Type
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Most garage doors last somewhere between 15 and 30 years, depending on the
                    material and how well they're maintained. Here's how the common types stack
                    up:
                  </p>
                  <div className="mt-6 overflow-x-auto">
                    <table className="w-full text-sm border border-black/5 rounded-lg overflow-hidden">
                      <thead>
                        <tr className="bg-crest-deep text-white text-left">
                          <th className="px-5 py-3 font-semibold">Door Type</th>
                          <th className="px-5 py-3 font-semibold">Typical Lifespan</th>
                          <th className="px-5 py-3 font-semibold">Notes</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white">
                        <tr className="border-t border-black/5">
                          <td className="px-5 py-3 text-crest-deep font-medium">Steel</td>
                          <td className="px-5 py-3 text-crest-deep/75">15–30 years</td>
                          <td className="px-5 py-3 text-crest-deep/75">
                            The most common choice — durable and low maintenance, but can rust
                            over time with coastal air.
                          </td>
                        </tr>
                        <tr className="border-t border-black/5">
                          <td className="px-5 py-3 text-crest-deep font-medium">Aluminum / Glass</td>
                          <td className="px-5 py-3 text-crest-deep/75">15–25 years</td>
                          <td className="px-5 py-3 text-crest-deep/75">
                            Lightweight and modern; glass panels and hardware may need attention
                            sooner than the frame.
                          </td>
                        </tr>
                        <tr className="border-t border-black/5">
                          <td className="px-5 py-3 text-crest-deep font-medium">Wood</td>
                          <td className="px-5 py-3 text-crest-deep/75">15–20 years</td>
                          <td className="px-5 py-3 text-crest-deep/75">
                            Beautiful, but needs regular staining and sealing to fight moisture
                            and warping.
                          </td>
                        </tr>
                        <tr className="border-t border-black/5">
                          <td className="px-5 py-3 text-crest-deep font-medium">Opener</td>
                          <td className="px-5 py-3 text-crest-deep/75">10–15 years</td>
                          <td className="px-5 py-3 text-crest-deep/75">
                            Usually the first major component to wear out — and the easiest to
                            upgrade.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </FadeUp>

                {/* What shortens life */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What Shortens a Garage Door's Life in Fairfield
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Living near the Bay Area coast is hard on a garage door. A few local factors
                    quietly shave years off its life:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Salty Bay Area air",
                        "Coastal moisture and salt accelerate rust on steel doors, hinges, rollers, and springs. Homes closer to the water tend to see corrosion sooner than inland properties.",
                      ],
                      [
                        "Summer heat",
                        "The intense inland heat around Fairfield expands and contracts metal and wood alike. Over seasons, that cycling can warp panels and stress hardware.",
                      ],
                      [
                        "Heavy daily use",
                        "A door that cycles several times a day wears its springs and opener far faster than one used once a day. Cycle count is the real measure of wear.",
                      ],
                      [
                        "Skipped maintenance",
                        "Lubrication, balance checks, and tightening loose hardware are cheap. Ignoring them lets small problems turn into expensive replacements.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Signs to replace */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Signs It's Time to Replace (Not Just Repair)
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Repairs keep a door going for a while, but eventually the math stops working
                    in your favor. Watch for these signs that a replacement is the smarter move:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Rusted or dented panels",
                        "Surface damage that can't be patched cleanly, or rust creeping across multiple sections, is a sign the door is past its prime.",
                      ],
                      [
                        "Warped sections",
                        "Warped or bent panels never seal properly, letting in drafts, water, and pests — and they put extra strain on the opener.",
                      ],
                      [
                        "Repeated spring breaks",
                        "If you're calling for spring replacement again and again, the door is telling you the whole system is worn and a new door may serve you better.",
                      ],
                      [
                        "Sagging or heavy movement",
                        "A door that sags, sticks, or feels dangerously heavy usually points to structural wear that repairs won't fix for long.",
                      ],
                      [
                        "Loud operation",
                        "Constant grinding, banging, or screeching means the door and hardware are working too hard and nearing the end.",
                      ],
                      [
                        "Missing modern safety features",
                        "Older doors often lack auto-reverse safety, modern insulation, and compatible opener mounts. Upgrading brings the whole system up to today's standards.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    One particular warning sign is repeated spring failure. A single{" "}
                    <Link
                      to="/blog/garage-door-spring-replacement-fairfield"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      spring replacement
                    </Link>{" "}
                    is a normal repair — but if you're doing it over and over, the door is
                    telling you the whole system is worn and a new door may serve you better.
                  </p>
                </FadeUp>

                {/* Repair vs replace */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Repair vs. Replace: How to Decide
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    The simplest way to decide is to weigh the cost of one more repair against
                    the value of a brand-new door. Before you commit, find out what the{" "}
                    <Link
                      to="/blog/garage-door-repair-cost-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      cost of a repair
                    </Link>{" "}
                    actually is, then ask yourself a few honest questions:
                  </p>
                  <div className="mt-6 space-y-4">
                    {[
                      [
                        "The one-third rule",
                        "If a single repair costs more than roughly a third of what a new door would run, replacement usually makes more financial sense.",
                      ],
                      [
                        "How old is the door?",
                        "A repair on a door that's still well under 15 years old is usually well worth it. Past 20-plus years with multiple issues, replacement wins.",
                      ],
                      [
                        "How often are you calling?",
                        "One isolated problem is normal. Repeated breakdowns of different parts mean you're patching a door that's already tired.",
                      ],
                      [
                        "What's your goal?",
                        "Staying put for years? A new door pays off in comfort and lower energy bills. Selling soon? A replacement boosts curb appeal and resale value.",
                      ],
                    ].map(([title, body], i) => (
                      <div
                        key={title}
                        className="flex items-start gap-4 bg-white border border-black/5 rounded-lg p-5"
                      >
                        <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep text-sm font-semibold">
                          {i + 1}
                        </span>
                        <div>
                          <h3 className="font-display text-base md:text-lg text-crest-deep">
                            {title}
                          </h3>
                          <p className="text-crest-deep/75 text-sm leading-relaxed mt-1">{body}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* New door benefits */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What a New Door Actually Gets You
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A replacement isn't just about fixing a problem — it's a genuine upgrade to
                    your home. A modern{" "}
                    <Link
                      to="/blog/garage-door-installation-cost-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      new garage door installation
                    </Link>{" "}
                    typically delivers:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Insulation — keeps the garage cooler in summer, warmer in winter, and quiets the door",
                      "Auto-reverse safety — the modern safety standard that stops and reverses the door on contact",
                      "Quiet operation — smooth rollers and a well-balanced door mean far less noise",
                      "Curb appeal — a new door instantly freshens the whole front of your home",
                      "Resale value — a garage door replacement is one of the highest-return home improvements",
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-4 bg-white border border-black/5 rounded-lg p-5"
                      >
                        <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crest-deep text-crest-lime">
                          <i className="ri-check-line"></i>
                        </span>
                        <p className="text-crest-deep/75 text-sm leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    If you're weighing a full replacement, it helps to know what a new door runs.
                    Start with our breakdown of{" "}
                    <Link
                      to="/blog/garage-door-installation-cost-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      new garage door installation
                    </Link>{" "}
                    pricing in Fairfield, and when you're ready,{" "}
                    <a
                      href="https://goldencoastdoors.com/"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      Golden Coast Doors
                    </a>{" "}
                    will give you an honest recommendation — repair if it makes sense, replace
                    only when it truly pays off.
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
                        <h3 className="font-display text-base md:text-lg text-crest-deep">{f.q}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{f.a}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* CTA */}
                <FadeUp>
                  <div className="mt-12 bg-crest-deep rounded-xl p-8 md:p-10">
                    <h2 className="font-display text-2xl md:text-3xl text-white">
                      Not sure if you should repair or replace?
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Golden Coast Doors serves Fairfield, CA and the surrounding area with
                      honest, no-pressure advice. We'll tell you straight whether a repair will
                      do the job or a new door is the smarter long-term call.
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
                        Call or text us and we will help you figure out whether your door needs a
                        repair or a replacement — before anything is booked.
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