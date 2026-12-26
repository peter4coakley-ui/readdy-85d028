import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post = blogPosts[3];

const faqs = [
  {
    q: "How do I know if my garage door spring is broken?",
    a: "The most common sign is a loud bang or snap from the garage, followed by a door that suddenly feels heavy and won't lift. You may also spot a visible gap in the coil above the door. If any of these happen, stop using the door immediately and call a professional.",
  },
  {
    q: "Can I replace a garage door spring myself?",
    a: "No. Torsion springs hold hundreds of pounds of tension, and winding them requires specialized bars and precise technique. A single mistake can cause serious injury. This is the one repair we always recommend leaving to a licensed professional.",
  },
  {
    q: "How long do garage door springs last?",
    a: "Standard springs are rated for roughly 10,000 cycles, which works out to about 7–10 years for a typical household. High-cycle springs rated for 25,000+ cycles can last considerably longer, especially if you use your door several times a day.",
  },
  {
    q: "Do you offer same-day spring replacement?",
    a: "Yes. Because a broken spring can trap your car or leave your home exposed, we do our best to get a technician out the same day whenever possible. We'll always be upfront about any same-day or after-hours fee before work begins.",
  },
];

export default function GarageDoorSpringReplacementFairfieldPost() {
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
                <span className="text-white whitespace-nowrap">
                  Garage Door Spring Replacement
                </span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Repair Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Garage Door Spring Replacement: What Fairfield Homeowners Need to Know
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
                  August 31, 2026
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
                      Your garage door spring does the heavy lifting every single time the
                      door goes up and down — and most of the time, you never give it a second
                      thought. Until the day it snaps. When it does, the door suddenly weighs
                      hundreds of pounds and won't budge. For Fairfield homeowners,{" "}
                      <strong>garage door spring replacement</strong> is one of the most common
                      repairs we handle, and knowing how it works (and what to do next) can
                      save you stress, money, and a potential injury. Here's everything you
                      need to know.
                    </p>
                  </div>
                </FadeUp>

                {/* How springs work */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    How Garage Door Springs Work
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A garage door can weigh anywhere from 150 to over 400 pounds, but the motor
                    in your opener isn't what lifts it. The springs do the real work,
                    counterbalancing the door's weight so a small motor can glide it open with
                    ease. There are two types, and they behave very differently.
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Torsion springs",
                        "Mounted horizontally on a shaft directly above the door, torsion springs wind and unwind to store energy. They're the modern standard — safer, smoother, and longer-lasting. When one snaps, you'll usually hear a distinct bang.",
                      ],
                      [
                        "Extension springs",
                        "Found on the sides of older doors, extension springs stretch and contract along the track. They carry less tension than torsion springs but still enough to cause serious injury, and they lack the same safety containment when they fail.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Warning signs */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Warning Signs Your Spring Is Broken or Failing
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Springs rarely fail without warning. Catching the signs early means a
                    scheduled replacement instead of a midnight emergency.
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "A loud bang from the garage",
                        "The classic sign of a snapped torsion spring. Stop using the door right away and don't force it open.",
                      ],
                      [
                        "The door feels heavy or won't lift",
                        "If the door barely moves or feels twice as heavy, the spring has lost its tension and is doing nothing to counterbalance the weight.",
                      ],
                      [
                        "A visible gap in the coil",
                        "Look at the spring above the door. A clean break or separation in the coil means it's snapped and needs replacement.",
                      ],
                      [
                        "The door sags or sits uneven",
                        "A door that drifts down or hangs crooked when released from the opener is a strong sign a spring is nearing the end of its life.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* DIY dangers */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    The Dangers of DIY Spring Replacement
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    This is the one garage door repair we urge homeowners never to attempt on
                    their own. Torsion springs hold hundreds of pounds of stored tension, and
                    when they're wound or released incorrectly, that energy lets go instantly.
                    A single slip with a winding bar can cause severe injury — to hands, face,
                    or worse.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Beyond the safety risk, a DIY job rarely goes right. Getting the torque
                    wrong leaves the door unbalanced, strains the opener, and wears out the new
                    spring prematurely. A licensed pro arrives with the right winding bars,
                    torque tools, and training to balance the door precisely and confirm the
                    opener and safety sensors work together afterward. If your door has a
                    broader issue, our{" "}
                    <Link
                      to="/blog/garage-door-repair-cost-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door repair cost guide
                    </Link>{" "}
                    walks through what a full visit typically covers.
                  </p>
                </FadeUp>

                {/* What to expect */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What to Expect During a Professional Replacement
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A spring replacement is usually a quick, one-visit job — most are done in
                    under an hour. Here's the typical flow:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "We inspect the door, spring type, and opener to confirm exactly what failed.",
                      "We replace the springs as a matched pair — never just one — so the door stays balanced and both springs age evenly.",
                      "We wind the new springs to the correct torque and test the door's balance by hand.",
                      "We lubricate the rollers, hinges, and spring, then run the door through a full open-and-close cycle to confirm smooth, quiet operation.",
                      "We haul away the old springs and leave the area clean.",
                    ].map((step, i) => (
                      <div key={i} className="flex items-start gap-4 bg-white border border-black/5 rounded-lg p-5">
                        <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep text-sm font-semibold">
                          {i + 1}
                        </span>
                        <p className="text-crest-deep/75 text-sm leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    For a full look at everything we install and repair, visit our{" "}
                    <Link
                      to="/services"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door services
                    </Link>{" "}
                    page.
                  </p>
                </FadeUp>

                {/* How long springs last */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    How Long Do New Springs Last?
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Spring lifespan is measured in cycles — one full open and close. Standard
                    springs are rated for about 10,000 cycles, which works out to roughly 7–10
                    years for a household that uses the door three to four times a day. If your
                    family comes and goes more often, you may want to consider high-cycle
                    springs rated for 25,000 cycles or more.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A few habits shorten spring life: a door that's out of balance, skipped
                    lubrication, and extreme temperature swings. The good news is that a
                    well-maintained, properly balanced door helps your springs reach — and even
                    exceed — their rated lifespan. If you're curious about what a full door
                    install involves, our{" "}
                    <Link
                      to="/blog/garage-door-installation-cost-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door installation cost guide
                    </Link>{" "}
                    covers the details.
                  </p>
                </FadeUp>

                {/* Maintenance tips */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Maintenance Tips to Extend Spring Life
                  </h2>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Lubricate twice a year",
                        "A light coat of a garage-door-specific lubricant on the springs, rollers, and hinges keeps things moving smoothly and cuts down on wear.",
                      ],
                      [
                        "Keep the door balanced",
                        "Disconnect the opener and lift the door halfway by hand. It should stay put. If it drops or rises, the spring tension is off and needs adjusting.",
                      ],
                      [
                        "Listen for changes",
                        "New grinding, squeaking, or straining noises are often the first sign a spring or roller is struggling. Don't ignore them.",
                      ],
                      [
                        "Schedule an annual tune-up",
                        "A quick professional inspection each year catches small issues before they become snapped springs or a failed opener.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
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
                      Broken spring? Don't wait.
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Golden Coast Doors offers fast, safe spring replacement with honest
                      pricing and no surprises. We'll tell you exactly what it costs before any
                      work begins.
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