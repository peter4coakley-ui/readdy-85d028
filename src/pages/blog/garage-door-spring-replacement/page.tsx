import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post = blogPosts[10];

const faqs = [
  {
    q: "How do I know if my garage door spring is broken?",
    a: "The most common sign is a loud bang from the garage followed by a door that suddenly feels heavy and won't lift. You may also see a visible gap in the coil above the door. If this happens, stop using the door and call a professional right away.",
  },
  {
    q: "How much does garage door spring replacement cost in Fairfield, CA?",
    a: "Most spring replacements in the Fairfield area run roughly $150 to $350 for a single torsion spring, or $300 to $500 for a matched pair with labor. The final price depends on the spring type, door weight, and whether it's a same-day emergency call.",
  },
  {
    q: "Can I replace a garage door spring myself?",
    a: "No. Torsion springs hold hundreds of pounds of stored tension, and winding them requires specialized bars and precise technique. A single slip can cause severe injury. This is the one repair we always recommend leaving to a licensed, insured professional.",
  },
  {
    q: "How long does a professional spring replacement take?",
    a: "A standard spring replacement usually takes under an hour on-site. Adding a balance check, lubrication, and a full safety test, most jobs are wrapped up within 60 to 90 minutes, and we haul away the old springs when we leave.",
  },
];

export default function GarageDoorSpringReplacementProPost() {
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
                <span className="text-white whitespace-nowrap">Garage Door Spring Replacement</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Repair Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Garage Door Spring Replacement: Signs, Cost &amp; Why You Shouldn't DIY It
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
                  October 13, 2026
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
                    alt="Garage door spring replacement in Fairfield, CA"
                    title="Garage Door Spring Replacement Fairfield CA — Golden Coast Doors"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      It usually happens out of nowhere: a loud bang from the garage, and then
                      the door won't lift. That snap is a spring letting go — the part that does
                      the actual heavy lifting on your garage door. For Fairfield homeowners,{" "}
                      <strong>garage door spring replacement</strong> is one of the most common
                      calls we get, and it's also the repair we most strongly advise against
                      tackling yourself. Here's what a spring does, how to spot a failing one,
                      what replacement costs, and why this is a job for a pro.
                    </p>
                  </div>
                </FadeUp>

                {/* How a spring works */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    How a Garage Door Spring Works — and Why It Breaks
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A residential garage door can weigh anywhere from 150 to over 400 pounds,
                    yet your opener motor is far too small to lift that on its own. The springs
                    make it possible by counterbalancing the door's weight, so a light motor can
                    glide it up and down smoothly.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Every open and close is one <strong>cycle</strong>, and a spring can only
                    flex so many times before the metal fatigues. Standard springs are rated for
                    around 10,000 cycles — roughly 7 to 10 years for a typical household. Add
                    rust from coastal air, extreme temperature swings, and a door that's gone
                    out of balance, and that lifespan can shorten fast. When the metal finally
                    gives, it releases all of its stored energy at once, which is exactly why
                    you hear that alarming bang.
                  </p>
                </FadeUp>

                {/* Warning signs */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Warning Signs of a Failing Spring
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Springs often give you clues before they snap completely. Watch for these:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "A loud bang from the garage",
                        "The classic sign of a snapped spring. Once you hear it, stop using the door and don't force it open — you could damage the opener or injure yourself.",
                      ],
                      [
                        "The door feels extremely heavy",
                        "If the door barely lifts or feels twice as heavy as usual, the spring has lost its tension and is no longer helping.",
                      ],
                      [
                        "A visible gap in the spring",
                        "Look at the coil above the door. A clean break or separation means it's snapped and needs replacing.",
                      ],
                      [
                        "The door sags or hangs crooked",
                        "A door that drifts down or sits uneven when released from the opener signals a spring nearing the end of its life.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Torsion vs extension */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Torsion vs. Extension Springs: What's the Difference?
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Knowing which type your door uses helps you understand the repair and the
                    cost. There are two main styles:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Torsion springs",
                        "Mounted on a shaft directly above the door, torsion springs twist to store energy. They're the modern standard — smoother, safer, and longer-lasting — and they're what we install on most new doors today.",
                      ],
                      [
                        "Extension springs",
                        "Found along the sides of older doors, extension springs stretch and contract. They carry less tension than torsion springs but can still cause serious injury, and they usually lack the same safety containment if they fail.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Cost */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Typical Spring Replacement Costs in Fairfield, CA
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Pricing depends on the spring type, the weight of your door, and whether
                    it's a scheduled visit or an emergency call. Here's what Fairfield
                    homeowners can generally expect to pay, parts and labor included:
                  </p>
                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full text-sm border border-black/5 rounded-lg overflow-hidden">
                      <thead>
                        <tr className="bg-crest-deep text-white text-left">
                          <th className="px-4 py-3 font-semibold">Job</th>
                          <th className="px-4 py-3 font-semibold whitespace-nowrap">Typical Range</th>
                        </tr>
                      </thead>
                      <tbody className="text-crest-deep/80">
                        <tr className="bg-white border-t border-black/5">
                          <td className="px-4 py-3">Single torsion spring</td>
                          <td className="px-4 py-3 whitespace-nowrap">$150 – $350</td>
                        </tr>
                        <tr className="bg-crest-cream border-t border-black/5">
                          <td className="px-4 py-3">Matched pair (recommended)</td>
                          <td className="px-4 py-3 whitespace-nowrap">$300 – $500</td>
                        </tr>
                        <tr className="bg-white border-t border-black/5">
                          <td className="px-4 py-3">Extension spring replacement</td>
                          <td className="px-4 py-3 whitespace-nowrap">$120 – $250</td>
                        </tr>
                        <tr className="bg-crest-cream border-t border-black/5">
                          <td className="px-4 py-3">Same-day / emergency service</td>
                          <td className="px-4 py-3 whitespace-nowrap">+ service fee</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    We always replace both springs as a matched pair, even if only one has
                    snapped. They've lived identical lives, so the second one is usually close
                    behind the first — replacing only one just means a second service call weeks
                    later. For a deeper look at the numbers, see our{" "}
                    <Link
                      to="/blog/garage-door-spring-replacement-cost-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      detailed spring replacement cost guide
                    </Link>
                    , and browse everything we handle on our{" "}
                    <Link
                      to="/services"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door services
                    </Link>{" "}
                    page.
                  </p>
                </FadeUp>

                {/* Why not DIY */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Why DIY Spring Replacement Is Dangerous
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    This is the one repair we urge homeowners never to attempt alone. Torsion
                    springs hold hundreds of pounds of stored tension, and winding them requires
                    specialized steel bars and precise technique. A single slip can release that
                    energy instantly — causing severe injury to hands, face, or worse.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Even beyond the safety risk, DIY jobs rarely go right. Incorrect torque
                    leaves the door unbalanced, strains the opener, and wears out your brand-new
                    spring prematurely. A licensed, insured pro arrives with the right tools and
                    training to balance the door precisely and verify the opener and safety
                    sensors work together. Have a related question before you book? Our{" "}
                    <Link
                      to="/faq"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      FAQ page
                    </Link>{" "}
                    answers the most common ones.
                  </p>
                </FadeUp>

                {/* How long it takes */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    How Long Does a Professional Replacement Take?
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A spring replacement is a fast, single-visit job. Most are finished on-site
                    in under an hour, and even with the extra checks, you're usually looking at
                    60 to 90 minutes from arrival to done. Here's the typical flow:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "We inspect the door, spring type, and opener to confirm exactly what failed.",
                      "We replace the springs as a matched pair so the door stays balanced and both age evenly.",
                      "We wind the new springs to the correct torque and test the door's balance by hand.",
                      "We lubricate the rollers, hinges, and springs, then run the door through a full cycle to confirm smooth, quiet operation.",
                      "We haul away the old springs and leave your garage clean.",
                    ].map((step, i) => (
                      <div key={i} className="flex items-start gap-4 bg-white border border-black/5 rounded-lg p-5">
                        <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep text-sm font-semibold">
                          {i + 1}
                        </span>
                        <p className="text-crest-deep/75 text-sm leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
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
                      Broken spring? We can help today.
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Golden Coast Doors offers fast, safe spring replacement across Fairfield
                      and Solano County, with honest pricing and no surprises. We'll tell you
                      exactly what it costs before any work begins.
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
                        Call or text us and we'll help you figure out exactly what your door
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