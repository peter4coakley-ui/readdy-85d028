import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post = blogPosts[1];

const faqs = [
  {
    q: "How much does it cost to replace a broken garage door spring?",
    a: "Replacing a standard torsion spring in Fairfield typically runs $150 to $350, including the part and labor. If you have a two-spring system — common on double doors — expect to replace both at once so the door stays balanced, which brings the total closer to $300 to $500. We recommend replacing springs in pairs for safety and longevity.",
  },
  {
    q: "Is it cheaper to repair or replace a garage door?",
    a: "In most cases, repairing is significantly cheaper — a spring, cable, or opener fix is a fraction of the cost of a new door. However, if your door has multiple failing panels, rusted tracks, or is 20+ years old, replacement often makes more sense long term. During your estimate we'll give you an honest comparison so you can decide.",
  },
  {
    q: "Do you charge extra for emergency garage door repair?",
    a: "Same-day and after-hours calls do carry a modest priority premium, and we're always upfront about it before scheduling. A good rule of thumb: if your door is closed and your home is secure, a regular scheduled appointment will almost always save you money. We'll tell you honestly whether it's safe to wait until morning.",
  },
  {
    q: "How long does a garage door repair take?",
    a: "Most common repairs — springs, cables, rollers, and opener issues — take 1 to 2 hours once we're on site. More involved work like track realignment or a full opener replacement may take a bit longer. We confirm the timeline before we begin.",
  },
];

export default function GarageDoorRepairCostPost() {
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
                  Garage Door Repair Cost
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
                Garage Door Repair Cost in Fairfield, CA | 2026 Pricing Guide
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
                    alt="Garage door repair in Fairfield, CA"
                    title="Garage Door Repair Cost Fairfield CA — Golden Coast Doors"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      A garage door that suddenly won't open, lets out a loud bang, or sags
                      to one side is one of the fastest ways to wreck a morning in Fairfield.
                      The first question most homeowners ask is the same: <strong>how much
                      will it cost to fix?</strong> The honest answer depends on what
                      actually broke. Below is a straight, no-fluff breakdown of 2026 garage
                      door repair pricing for the Fairfield and greater Bay Area market, so
                      you know what to expect before you even pick up the phone.
                    </p>
                  </div>
                </FadeUp>

                {/* Common problems */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Common Garage Door Problems in Fairfield Homes
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Most of the service calls we run across Solano and Napa counties fall
                    into a handful of familiar categories. Knowing which one you're dealing
                    with is the fastest way to get an accurate price.
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Broken torsion spring",
                        "A loud bang from the garage is almost always a snapped spring. The door will feel extremely heavy and refuse to lift — don't force it, and don't use the opener.",
                      ],
                      [
                        "Opener failure",
                        "If the motor runs but the door won't move, or the remote stops working, the culprit is usually the drive, the sensors, or the logic board.",
                      ],
                      [
                        "Snapped cables & worn rollers",
                        "Cables take the weight when a spring lets go, and rollers wear out over time. Both are fast, affordable fixes when caught early.",
                      ],
                      [
                        "Off-track door",
                        "A door that jumps its tracks usually stems from a broken spring, a cable failure, or impact. Stop using it and call a pro — operating it is unsafe.",
                      ],
                      [
                        "Dented or damaged panel",
                        "A stray car bumper or basketball can dent a panel. Sometimes it's a single-panel repair; other times the whole door needs to be assessed.",
                      ],
                      [
                        "Noisy, sluggish operation",
                        "Grinding, squeaking, or slow movement points to worn hardware or an out-of-balance door overworking the opener.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* What affects cost */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What Affects Garage Door Repair Cost in the Bay Area?
                  </h2>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Door type",
                        "A standard sectional door is the most straightforward to repair. Carriage-house, full-view glass, and custom doors often need specialty parts and extra care, which raises the price.",
                      ],
                      [
                        "Material",
                        "Steel and aluminum panels are generally economical to fix. Wood doors cost more because of the labor involved in matching and refinishing the material.",
                      ],
                      [
                        "Labor rates",
                        "Local labor rates across the Bay Area run higher than the national average, which is reflected in most quotes. That higher rate also buys faster, more experienced service.",
                      ],
                      [
                        "Parts availability",
                        "Common parts like springs and cables are usually in stock. Older or uncommon door models may require ordering a specific part, adding time and cost.",
                      ],
                      [
                        "Emergency vs scheduled",
                        "Scheduling during normal business hours is the most affordable option. Same-day or after-hours emergency calls carry a premium for the rush.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Average prices */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Average Prices for Common Garage Door Repairs in Fairfield
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Repair costs are driven by the specific part that failed. Below are
                    realistic 2026 ranges for the repairs we see most often.
                  </p>
                  <div className="mt-6 space-y-3">
                    {[
                      ["Spring replacement", "$150 – $500"],
                      ["Opener repair", "$100 – $450"],
                      ["Cable & roller service", "$120 – $350"],
                      ["Panel repair", "$250 – $800+"],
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
                    These are general ranges, not quotes — your exact price depends on the
                    factors above and a quick look at your door.
                  </p>
                </FadeUp>

                {/* Panel replacement vs full door */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Panel Replacement vs. Full Door Replacement
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A single dented panel is often repairable — usually $250 to $800 or more
                    depending on the material and whether the panel can be color-matched.
                    But if your door has multiple damaged sections, rusted tracks, or is
                    pushing 20+ years old, replacing the whole door is frequently the
                    smarter financial call.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    During your estimate we'll lay out both options honestly, so you can see
                    the repair price side by side with the cost of a new door. If replacement
                    ends up making more sense, our{" "}
                    <Link to="/blog/garage-door-installation-cost-fairfield-ca" className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime">
                      garage door installation cost guide
                    </Link>{" "}
                    breaks down exactly what to budget for.
                  </p>
                </FadeUp>

                {/* Why hire a licensed pro */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Why Hire a Licensed Local Garage Door Pro
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    It's tempting to save money with a DIY fix, but a garage door is one of
                    the most dangerous systems in your home — torsion springs are under
                    hundreds of pounds of tension. Here's why going with a licensed local pro
                    is worth it.
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Safety first",
                        "Springs and cables are the leading cause of garage door injuries. A pro has the training and protective equipment to work on them without putting you or your family at risk.",
                      ],
                      [
                        "Warranty protection",
                        "Many door and opener warranties require service by a qualified technician. A DIY repair can void that coverage entirely.",
                      ],
                      [
                        "Right tools, right fix",
                        "Proper repair needs winding bars, cable pullers, and precise torque tools — not an average toolbox. We arrive with everything needed to finish in one visit.",
                      ],
                      [
                        "Code compliance",
                        "A professional ensures your door, sensors, and opener meet local safety codes and work together correctly — important for safety and resale value.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    See the full range of what we handle on our{" "}
                    <Link to="/services" className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime">
                      garage door services
                    </Link>{" "}
                    page.
                  </p>
                </FadeUp>

                {/* Emergency tips */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Emergency Garage Door Repair Tips
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    When your door fails at the worst possible moment, the right first moves
                    can protect your home and your wallet.
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Stop using it immediately",
                        "If the door is off-track, sagging, or the spring snapped, do not keep operating it. Forcing it causes more damage and can be dangerous.",
                      ],
                      [
                        "Secure the opening",
                        "If the door is stuck open, do what you can to keep the garage secure until we arrive. A stuck door leaves your home exposed.",
                      ],
                      [
                        "Take photos and describe the symptoms",
                        "A quick photo and a clear description of what happened helps us bring the right parts and give you a tighter estimate before we even show up.",
                      ],
                      [
                        "Call or text us",
                        "We'll tell you honestly whether it's a true emergency or safe to wait for a regular appointment — so you don't pay a premium you don't need.",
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
                      Need a repair you can trust?
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Get an honest, no-pressure quote from Golden Coast Doors. We'll tell
                      you exactly what's wrong and what it costs to fix — before any work
                      begins.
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