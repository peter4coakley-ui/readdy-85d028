import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post = blogPosts[2];

const faqs = [
  {
    q: "How much does it cost to replace a garage door spring?",
    a: "Replacing a single torsion spring in Fairfield typically runs $150 to $350, while a full dual-spring pair on a double door lands between $300 and $500 including parts and labor. Extension springs run slightly less, around $120 to $250 each. Your exact price depends on the spring's size, cycle rating, and your door's weight.",
  },
  {
    q: "Should I replace one spring or both?",
    a: "Both. Garage door springs are installed as a matched pair and wear at roughly the same rate. If one has snapped, the other is usually close behind. Replacing both at once keeps the door balanced, extends the life of the new springs, and saves you a second service call down the road.",
  },
  {
    q: "How long do garage door springs last?",
    a: "Most standard springs are rated for around 10,000 cycles — roughly 7 to 10 years of normal use for a typical household. Heavy use, extreme temperatures, and a door that's out of balance can shorten that lifespan. High-cycle springs rated for 25,000+ cycles are available if you want maximum longevity.",
  },
  {
    q: "Do you offer same-day spring replacement?",
    a: "Yes. A broken spring can leave your car trapped or your home exposed, so we do our best to get a technician out the same day whenever possible. We'll be upfront about any same-day or after-hours premium before any work begins.",
  },
];

export default function GarageDoorSpringReplacementCostPost() {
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
                  Garage Door Spring Replacement Cost
                </span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Cost Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Garage Door Spring Replacement Cost in Fairfield, CA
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
                  August 29, 2026
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <i className="ri-time-line text-crest-lime"></i>
                  7 min read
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
                    title="Garage Door Spring Replacement Cost Fairfield CA — Golden Coast Doors"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      A loud bang from the garage is almost never good news. Nine times out
                      of ten, it's a snapped torsion spring — the part that does the real
                      heavy lifting every time your door opens and closes. When it goes, the
                      door suddenly feels impossibly heavy and refuses to lift. The first
                      question every Fairfield homeowner asks is the same:{" "}
                      <strong>how much is a spring replacement going to cost?</strong> Here's
                      a clear, honest breakdown of 2026 garage door spring replacement
                      pricing so you know exactly what to expect.
                    </p>
                  </div>
                </FadeUp>

                {/* Average prices */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Average Spring Replacement Prices in Fairfield, CA
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    The cost of a spring replacement is driven by the type of spring, your
                    door's size and weight, and the spring's quality rating. Below are
                    realistic 2026 ranges for the most common setups we install across
                    Solano and Napa counties.
                  </p>
                  <div className="mt-6 space-y-3">
                    {[
                      ["Torsion spring (single)", "$150 – $350"],
                      ["Extension spring (single)", "$120 – $250"],
                      ["Dual-spring system (pair)", "$300 – $500"],
                    ].map(([label, price]) => (
                      <div
                        key={label}
                        className="flex items-center justify-between bg-white border border-black/5 rounded-lg px-5 py-4"
                      >
                        <span className="text-crest-deep text-sm md:text-base font-medium">
                          {label}
                        </span>
                        <span className="font-display text-crest-deep text-sm md:text-base whitespace-nowrap">
                          {price}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/60 text-sm mt-4">
                    These ranges include both parts and professional labor. Your exact quote
                    depends on the factors below and a quick look at your door.
                  </p>
                </FadeUp>

                {/* Factors */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What Factors Affect Spring Replacement Cost?
                  </h2>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Spring type",
                        "Torsion springs — the type mounted horizontally above the door — are the modern standard and cost slightly more than older extension springs, but they're safer, smoother, and last longer.",
                      ],
                      [
                        "Door size & weight",
                        "A heavier double garage door needs stronger, larger springs than a single door. The more weight the spring has to counterbalance, the higher the part cost.",
                      ],
                      [
                        "Cycle rating",
                        "Springs are rated by how many open-and-close cycles they'll last. Standard 10,000-cycle springs are the economical choice; high-cycle springs rated for 25,000+ cycles cost more upfront but can outlast two or three standard sets.",
                      ],
                      [
                        "Labor",
                        "Spring replacement requires specialized winding bars and precision torque, so it's not a DIY job. Professional labor is built into every quote and is well worth it for the safety alone.",
                      ],
                      [
                        "Warranty",
                        "Higher-quality springs often come with a longer warranty. We'll explain the lifespan and coverage of each option so you can choose the right balance of price and longevity.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Emergency vs scheduled */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Same-Day Emergency vs. Scheduled Spring Replacement
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A broken spring is a safety and security issue — your door won't lift
                    normally, and forcing it can cause serious damage or injury. That's why
                    we treat most spring failures as a priority.
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Scheduled service",
                        "If your door is secure and you can wait a day, a scheduled appointment is the most affordable option with no rush premium.",
                      ],
                      [
                        "Same-day service",
                        "We do our best to get a technician out the same day for spring failures, since a stuck door can trap a car or leave a home exposed. A modest priority fee may apply.",
                      ],
                      [
                        "After-hours emergency",
                        "Nights, weekends, and holidays carry the highest premium, but we're always upfront about it. We'll tell you honestly whether it's safe to wait until morning.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Signs */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Signs You Need a Spring Replacement
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Springs don't always snap without warning. Catching the early signs can
                    save you from a sudden, inconvenient failure — and sometimes a more
                    expensive emergency call.
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "A loud bang from the garage",
                        "This is the classic sign of a snapped torsion spring. Stop using the door immediately and don't try to force it open.",
                      ],
                      [
                        "Door feels heavy or won't lift",
                        "If the door barely moves or feels twice as heavy, the spring has likely lost its tension. Operating it in this state is dangerous and strains the opener.",
                      ],
                      [
                        "Visible gap in the spring",
                        "Take a look at the spring above the door. If you see a visible separation or break in the coil, it's snapped and needs replacement.",
                      ],
                      [
                        "Door sags or is unbalanced",
                        "A door that drifts down or sits uneven when released from the opener is a warning sign that a spring is nearing the end of its life.",
                      ],
                      [
                        "Opener straining",
                        "If the opener sounds labored or struggles to lift the door, the spring may be failing and forcing the motor to do the spring's job.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Why pro */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Why Spring Replacement Is Never a DIY Job
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Torsion springs hold hundreds of pounds of tension. When they snap —
                    or when they're wound incorrectly during installation — they release
                    that energy instantly. A single mistake with a winding bar can cause
                    serious injury, which is why this is the one repair we always advise
                    homeowners to leave to a licensed professional.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A pro has the right winding bars, torque tools, and training to do the
                    job safely, balance the door correctly, and confirm the opener and
                    safety sensors work together afterward. For more on what goes into a
                    full repair visit, see our{" "}
                    <Link to="/blog/garage-door-repair-cost-fairfield-ca" className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime">
                      garage door repair cost guide
                    </Link>{" "}
                    — and if you'd like to know your options across all our services, head
                    over to our{" "}
                    <Link to="/services" className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime">
                      garage door services
                    </Link>{" "}
                    page.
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
                      Snapped spring? Get it fixed fast.
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Golden Coast Doors offers fast, safe spring replacement with honest
                      pricing and no surprises. We'll tell you exactly what it costs before
                      any work begins.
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
                        {blogPosts.filter((p) => p.slug !== post.slug).length === 0 && (
                          <p className="text-sm text-crest-deep/50">
                            More guides are on the way. Check back soon.
                          </p>
                        )}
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