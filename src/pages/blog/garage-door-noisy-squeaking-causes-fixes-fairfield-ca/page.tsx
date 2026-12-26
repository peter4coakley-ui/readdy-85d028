import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post = blogPosts[8];

const faqs = [
  {
    q: "Why is my garage door so noisy all of a sudden?",
    a: "Sudden noise almost always has a physical cause — a dry or worn roller, a loosened bolt, or a torsion spring that's starting to fail. Garage doors rarely get loud for no reason, so treat a new squeak, grind, or pop as an early warning and inspect the door before the noise turns into a breakdown.",
  },
  {
    q: "What makes a garage door squeak when it opens?",
    a: "Squeaking is usually metal-on-metal friction from dry hinges, rollers, or bearing plates. A proper garage-door lubricant on those moving parts fixes most squeaks immediately. If the squeal keeps coming back after lubricating, a roller or bearing has likely worn out and needs replacing.",
  },
  {
    q: "Is a noisy garage door dangerous?",
    a: "It depends on the sound. Squealing and rattling are usually harmless and just need lubrication or tightening. But a loud popping or banging — especially with a door that suddenly feels heavy — points to a broken torsion spring or cable, which is a genuine safety hazard. Stop using the door and call a licensed pro.",
  },
  {
    q: "Can I fix a noisy garage door myself?",
    a: "Lubricating the moving parts and tightening loose bolts are safe DIY fixes that quiet most noisy doors. Anything involving springs, cables, or the door's balance should be left to a professional — those parts hold dangerous stored tension and can cause serious injury if handled incorrectly.",
  },
];

export default function GarageDoorNoisySqueakingPost() {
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
                <span className="text-white whitespace-nowrap">Noisy Door</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Repair Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Why Is Your Garage Door So Noisy? Causes &amp; Fixes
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
                  September 28, 2026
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
                    alt="Noisy squeaking garage door repair in Fairfield CA"
                    title="Noisy Squeaking Garage Door Causes &amp; Fixes Fairfield CA — Golden Coast Doors"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      A <strong>noisy garage door</strong> is one of those things you can't
                      un-hear. First it's a little squeak, then a rattle, and before long every
                      cycle sounds like the whole thing is coming apart. The good news: sound is
                      actually useful information. Different noises point to different problems,
                      and most of them are fixable. Here's how to read the sounds coming from
                      your door — and know which ones you can fix yourself.
                    </p>
                  </div>
                </FadeUp>

                {/* What each sound means */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What Each Sound Actually Means
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Your door is telling you what's wrong. Match the sound you're hearing to the
                    culprit below:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Squealing or squeaking",
                        "Worn or dry rollers are the usual cause. As rollers lose lubrication or the bearings wear, metal grinds against metal on the track. A good lubrication usually quiets it — a persistent squeal means the rollers need replacing.",
                      ],
                      [
                        "Grinding",
                        "A low grinding noise points to the opener itself — usually dry or worn gears, a failing motor, or a chain that's too tight. Grinding is one of the clearest signs an opener is on its way out.",
                      ],
                      [
                        "Popping or banging",
                        "This is the one to take seriously. A loud pop or bang often means a torsion spring has snapped or is failing. The door will usually feel much heavier afterward. Stop using it and call a pro.",
                      ],
                      [
                        "Rattling or clanking",
                        "Loose hardware — hinge bolts, track brackets, roller stems, or the opener rail — rattles as the door moves. Tightening the loose fasteners is often all it takes.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* DIY fixes */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    The DIY Fixes That Actually Work
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Before you call anyone, try these safe, simple steps. They resolve the
                    majority of noisy-door complaints on their own:
                  </p>
                  <div className="mt-6 space-y-4">
                    {[
                      [
                        "Lubricate the moving parts",
                        "Spray a garage-door-specific lubricant on the hinges, rollers, bearing plates, torsion spring, and the opener chain or belt. This single step kills most squeaks and squeals.",
                      ],
                      [
                        "Tighten loose hardware",
                        "Go around the door and snug up any loose hinge bolts, roller brackets, and track supports. Don't over-torque — just snug them so nothing rattles.",
                      ],
                      [
                        "Wipe down and clear the tracks",
                        "Dust and grit in the tracks add friction and noise. Wipe them clean with a dry cloth — and never lubricate the track itself, since grease attracts grime.",
                      ],
                      [
                        "Check the opener chain or belt tension",
                        "A loose chain rattles and a too-tight one grinds. A belt-drive opener is also simply quieter than a chain if noise is your main complaint.",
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
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    If you'd rather not guess, our full guide to{" "}
                    <Link
                      to="/blog/garage-door-maintenance-tips"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door maintenance tips
                    </Link>{" "}
                    walks through the same routine step by step.
                  </p>
                </FadeUp>

                {/* Safety warning */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    When a Noise Means Something Dangerous
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Some noises are cosmetic. Others are safety warnings. A torsion spring holds
                    enough stored energy to cause serious injury — it's not a DIY part. Never try
                    to lubricate, adjust, or replace a spring or cable yourself.
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "A loud pop or bang, followed by a door that won't lift or feels extremely heavy",
                      "A visible gap in the torsion spring coil above the door",
                      "Frayed, kinked, or slack lift cables",
                      "A door that hangs crooked or comes off the track",
                      "Any grinding or burning smell coming from the opener motor",
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-4 bg-white border border-black/5 rounded-lg p-5"
                      >
                        <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crest-deep text-crest-lime">
                          <i className="ri-alert-line"></i>
                        </span>
                        <p className="text-crest-deep/75 text-sm leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    If any of those apply, stop cycling the door and give us a call. A failing{" "}
                    <Link
                      to="/blog/garage-door-spring-replacement-fairfield"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      spring replacement
                    </Link>{" "}
                    is a same-day fix when it's caught early — and a serious hazard if it isn't.
                  </p>
                </FadeUp>

                {/* Maintenance checklist */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    A Simple Checklist to Quiet the Door and Extend Its Life
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Run through this twice a year and your door will stay smooth, quiet, and
                    safer for far longer:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Lubricate rollers, hinges, springs, and the opener drive",
                      "Tighten any loose bolts and brackets",
                      "Wipe the tracks clean without greasing them",
                      "Test the balance by lifting the door halfway with the opener disconnected",
                      "Test the safety sensors and confirm the door reverses on contact",
                      "Look for rust, worn rollers, or frayed cables and replace as needed",
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-4 bg-white border border-black/5 rounded-lg p-5"
                      >
                        <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep">
                          <i className="ri-check-line"></i>
                        </span>
                        <p className="text-crest-deep/75 text-sm leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    A door that's quiet is usually a door that's healthy. If you'd rather have a
                    professional handle it, our full list of{" "}
                    <Link
                      to="/services"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door services
                    </Link>{" "}
                    includes tune-ups and repairs for every kind of noise — and we serve{" "}
                    <Link
                      to="/"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      Fairfield, CA
                    </Link>{" "}
                    and the surrounding area.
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
                      Still hearing that noise?
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Golden Coast Doors serves Fairfield, CA and the surrounding area with
                      honest, no-pressure diagnostics. We'll track down exactly what's causing
                      the noise and tell you straight what it needs — before anything is booked.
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
                        Call or text us and we will help you figure out exactly what your door
                        needs — before anything is booked.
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