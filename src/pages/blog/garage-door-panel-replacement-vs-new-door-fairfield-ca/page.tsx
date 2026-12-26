import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post =
  blogPosts.find(
    (p) => p.slug === "/blog/garage-door-panel-replacement-vs-new-door-fairfield-ca"
  ) || blogPosts[blogPosts.length - 1];

const linkClass =
  "text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime";

const panelArguments = [
  {
    title: "The door is recent — and the model is still made",
    body: "Panel replacement works best on a door that is still in production. If the door went up in the last several years and the manufacturer still builds that profile, a single section can usually be ordered to match the original. On a door that is fifteen or twenty years old, the panel you need may no longer exist, and the search for a used or salvaged match can cost more in time than it saves.",
  },
  {
    title: "One section took the hit, and the rest is sound",
    body: "The typical panel job is a car that came in too far, a bike rack, a ladder left against the door, or a ball. The damaged section is the visible injury but not the underlying problem. If the other sections are straight, the bottom seal still sits flat and the door rises evenly by hand, the rest of the door is doing its job.",
  },
  {
    title: "The tracks, cables and springs are in good shape",
    body: "This is the part homeowners skip. A panel does not come off and go back on in a vacuum — it is part of a balanced assembly. If the track is bent from the same impact, or the spring is already near the end of its life, replacing only the panel means the door still does not work right once the new section is on it.",
  },
  {
    title: "The door is still worth keeping",
    body: "A door you like the look of, in a color you cannot get anymore, on a garage opening that is an unusual size, is a strong argument for repair. Replacing a panel keeps the proportions, the street look and the neighboring trim all exactly as they were.",
  },
];

const replaceArguments = [
  {
    title: "The style or profile is discontinued",
    body: "The deciding factor more often than anything else. A raised panel door from decades ago has a specific rib pattern and stile width. Even if the color can be matched, the profile will not line up, and a mismatched section on a door you see every day is not something anyone stays happy with.",
  },
  {
    title: "Panels are failing one after another",
    body: "One damaged panel is a repair. A door where a new section has been needed every year or two is a door that has stopped being worth patching — the cost spreads out and stays invisible until you add it up. Repeated failures usually point at something structural, not at bad luck.",
  },
  {
    title: "The track or the hardware was damaged in the same event",
    body: "A bent vertical track, a crushed hinge stile, a snapped cable and an off-balance door are not cosmetic problems. If the impact reached the frame, the honest answer is that a panel alone restores the look but not the function, and a door that runs crooked will damage the new section too.",
  },
  {
    title: "Age and hidden damage underneath",
    body: "Rust creeping up from the bottom section, separated skins on a steel door, a wood door that has absorbed water and swelled — these show up as surface damage but are really a door reaching the end of its service life. Patching a section on a door like that buys months.",
  },
  {
    title: "You were already planning an upgrade",
    body: "If the door is old, uninsulated, loud and the only thing standing between you and a quieter, better-sealing door on the side of the house you actually look at, then spending on panel work is spending on a door you were about to retire.",
  },
];

const inspectionPoints = [
  {
    label: "Springs and cables",
    detail:
      "Read the spring for a cycle rating and inspect the cables for fraying or a broken strand. A door whose spring is near the end is a door where the next expense is coming regardless of the panel.",
  },
  {
    label: "Track alignment",
    detail:
      "Run a straight edge along the vertical and horizontal track. A track that is out of plane is the reason a door grinds, and it will wear a new panel just as fast as the old one.",
  },
  {
    label: "Panel profile and color",
    detail:
      "The profile number, the stile width, the embossment, and a paint or finish code if one exists. Without these, ordering the right section is guesswork.",
  },
  {
    label: "Rollers and hinges",
    detail:
      "Worn rollers and loose hinges let the door shift in the track. That shift is often what damages a panel in the first place.",
  },
  {
    label: "Door balance",
    detail:
      "Disconnect the opener and lift the door to halfway. It should hold there. A door that drops is out of balance, and an out-of-balance door is what an opener strains against.",
  },
  {
    label: "The bottom seal and the slab",
    detail:
      "A seal that no longer touches the floor lets water in and is a separate, cheap fix — but it also tells you how the door is landing.",
  },
];

const questionsForContractor = [
  {
    q: "Can you still get this exact panel?",
    why: "Ask for the profile and a lead time, not a maybe. If the answer is that it will have to be sourced, ask what happens if it does not arrive.",
  },
  {
    q: "What else did you check before quoting the panel?",
    why: "Springs, cables, tracks, rollers, balance. A quote for a panel that skips the rest has not been diagnosed.",
  },
  {
    q: "Will the color and finish match the existing sections?",
    why: "New paint against weathered paint never matches perfectly, and some finishes cannot be blended. Better to know before the panel is on the door.",
  },
  {
    q: "Does the price include balancing and testing after the swap?",
    why: "A new section changes the weight of the door. It has to be rebalanced and the opener's travel and force re-checked, or you will be calling someone back.",
  },
  {
    q: "If this panel is unavailable, what are my options?",
    why: "A good answer includes the realistic alternative — a different profile, a set of sections, or a new door — with an honest comparison, not a jump straight to replacement.",
  },
];

export default function PanelReplacementVsNewDoorPost() {
  return (
    <div className="bg-crest-cream">
      <JsonLd
        data={buildBlogPostSchema({
          slug: post.slug,
          headline: "Garage Door Panel Replacement vs. a New Door",
          description: post.description,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
          image: post.image,
        })}
      />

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
                <span className="text-white whitespace-nowrap">Repair or Replace</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Repair Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Garage Door Panel Replacement vs. a New Door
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
                  December 17, 2026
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
                    alt="Garage door knocked off its track after an impact, with the bent vertical track and damaged bottom section visible"
                    title="Garage Door Panel Replacement vs. a New Door — Golden Coast Doors, Fairfield CA"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      Often one damaged panel can be replaced on its own — and it is the right call
                      when the door is recent, the panel is still available, and the tracks, springs
                      and cables were not part of the damage. It stops being the right call when the
                      door is old, the profile is discontinued, the track was bent in the same
                      impact, or the door has been failing section by section. Below is how that
                      decision actually gets made, and what to check before you spend on either.
                    </p>
                  </div>
                </FadeUp>

                {/* What each is */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What a Panel Replacement Actually Is
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A sectional garage door is a stack of hinged sections that travel in a track.
                    Replacing a panel means removing the damaged section, sliding a matching one into
                    its place on the same hinges, and then re-checking the whole assembly — because a
                    door is balanced as one object, not section by section. The door, the tracks, the
                    springs and the opener all stay.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A new door means the sections, the tracks, the hardware and usually the springs
                    come out and everything goes back in new, sized and balanced for the new door's
                    weight. In our installs that includes measuring the opening, hauling the old door
                    away, and fine-tuning the new one before we leave — the same door, but a
                    different job entirely.
                  </p>
                  <div className="mt-5 bg-white border-l-4 border-crest-lime rounded-lg p-5">
                    <p className="text-crest-deep/80 text-sm leading-relaxed">
                      <strong className="text-crest-deep">The distinction that matters:</strong> a
                      panel fixes what you can see. A door fixes what you can see plus everything
                      holding it up. If the impact that dented the panel also moved the track, a panel
                      alone restores the appearance and leaves the cause in place.
                    </p>
                  </div>
                </FadeUp>

                {/* When panel */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    When a Single Panel Is the Right Call
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Four conditions, and it is worth being strict about them. When all four line up,
                    a panel replacement is a good, honest repair rather than a stopgap.
                  </p>
                  <div className="mt-5 space-y-4">
                    {panelArguments.map((item) => (
                      <div key={item.title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{item.title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{item.body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* When full door */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    When a Full Door Makes More Sense
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    None of these are about selling a door. They are the situations where patching a
                    section leaves you with the same problem wearing a new panel.
                  </p>
                  <div className="mt-5 space-y-4">
                    {replaceArguments.map((item) => (
                      <div key={item.title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{item.title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{item.body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    If you are weighing a new door, our guide to{" "}
                    <Link to="/blog/new-garage-door-cost-fairfield-ca" className={linkClass}>
                      what a new garage door costs in Fairfield
                    </Link>{" "}
                    walks through what drives the number by material and style, and the{" "}
                    <Link to="/blog/garage-door-materials-comparison" className={linkClass}>
                      materials comparison
                    </Link>{" "}
                    is the honest version of steel versus wood versus aluminum and glass.
                  </p>
                </FadeUp>

                {/* Inspection */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What a Technician Checks Before Quoting
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    This is the list that decides the answer, and it is why a quote over the phone is
                    a guess. Any of these can turn a panel job into a door job — or reveal that the
                    panel was never the real problem.
                  </p>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {inspectionPoints.map((item) => (
                      <div key={item.label} className="bg-white border border-black/5 rounded-lg p-5">
                        <div className="flex items-center gap-2.5">
                          <span className="w-7 h-7 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime shrink-0">
                            <i className="ri-check-line text-sm"></i>
                          </span>
                          <h3 className="font-display text-sm md:text-base text-crest-deep leading-snug">
                            {item.label}
                          </h3>
                        </div>
                        <p className="text-crest-deep/70 text-sm leading-relaxed mt-2">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    Our{" "}
                    <Link to="/services" className={linkClass}>
                      garage door repair service
                    </Link>{" "}
                    is built around diagnosing the actual cause rather than patching the visible
                    damage — which sometimes means telling a homeowner the panel they asked about is
                    the smaller issue.
                  </p>
                </FadeUp>

                {/* Matching */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Why Matching Color and Profile Is Often the Deciding Factor
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Functionally, sections are interchangeable. Visually, they are not. Three things
                    have to line up before a panel is worth ordering:
                  </p>
                  <div className="mt-5 space-y-3">
                    {[
                      [
                        "The profile",
                        "The rib pattern, the stile width and whether the panel is embossed. Two doors that look the same from the sidewalk can have different panel geometry, and a section that does not align with its neighbors is obvious at a glance.",
                      ],
                      [
                        "The color and finish",
                        "Even when the paint code matches, a new section next to sections that have spent years in the sun reads as newer. On a white door this is usually invisible. On a dark or woodgrain finish it can be the thing you notice every time you pull into the driveway.",
                      ],
                      [
                        "The material and thickness",
                        "Sections are made in different steel gauges and with different back construction. Mixing a thin section into a heavier door changes how the door balances and how it sounds going up.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    This is where the decision usually lands. If the section matches, repair wins. If
                    it cannot be matched, a full door is not an upsell — it is the only option that
                    leaves the front of the house looking right.
                  </p>
                </FadeUp>

                {/* Questions */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What to Ask a Contractor
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Five questions, and what a good answer sounds like:
                  </p>
                  <div className="mt-5 space-y-3">
                    {questionsForContractor.map((item, i) => (
                      <div
                        key={item.q}
                        className="flex items-start gap-4 bg-white border border-black/5 rounded-lg p-5"
                      >
                        <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep text-sm font-semibold">
                          {i + 1}
                        </span>
                        <div>
                          <p className="font-display text-base md:text-lg text-crest-deep">
                            {item.q}
                          </p>
                          <p className="text-crest-deep/70 text-sm leading-relaxed mt-1.5">
                            {item.why}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Protecting */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    How to Protect the Door Afterward
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Whichever way you go, the door you end up with lasts based on what happens in the
                    months after the work, not during it.
                  </p>
                  <div className="mt-5 space-y-3">
                    {[
                      [
                        "Correct the thing that caused the damage",
                        "If a car hit the door, the clearance in that bay is the real problem. Shortening what is parked there, or adding a simple stop marker on the floor, prevents the second panel.",
                      ],
                      [
                        "Have the door balanced and tested after any panel swap",
                        "A new section changes the weight distribution. Balance, travel limits and the opener's force setting should all be re-checked — this is part of the job, not an extra.",
                      ],
                      [
                        "Keep the tracks clean and the hardware lubricated",
                        "Grit in the track and dry hinges are what make a door shift and grind, and a shifting door is how panels get damaged in the first place.",
                      ],
                      [
                        "Book an annual tune-up",
                        "An inspection, lubrication, balance check and safety sensor test catches a worn roller or a spring on its way out before it becomes a panel or a door.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="flex items-start gap-3 bg-white border border-black/5 rounded-lg p-5">
                        <span className="w-7 h-7 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime shrink-0 mt-0.5">
                          <i className="ri-shield-check-line text-sm"></i>
                        </span>
                        <div>
                          <p className="font-display text-base text-crest-deep">{title}</p>
                          <p className="text-crest-deep/70 text-sm leading-relaxed mt-1">{body}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    We use name-brand springs, openers and hardware rather than cheap imports, and
                    prioritize same-day calls for the two situations that leave a house open — a
                    broken spring and a door off its track.
                  </p>
                </FadeUp>

                {/* CTA */}
                <FadeUp>
                  <div className="mt-12 bg-crest-deep rounded-xl p-8 md:p-10">
                    <h2 className="font-display text-2xl md:text-3xl text-white">
                      Not sure which one your door needs?
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Send a photo of the damage and we will tell you straight whether a panel will do
                      it or whether you are better off with a new door. Free estimates across
                      Fairfield and the surrounding Bay Area. No shortcuts, just quality work. Call or
                      text (707) 419-0434, or email{" "}
                      <a
                        href="mailto:gcdestimates@gmail.com"
                        className="text-crest-lime underline underline-offset-2 hover:text-white"
                      >
                        gcdestimates@gmail.com
                      </a>
                      .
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
                      <h3 className="font-display text-lg">Panel or whole door?</h3>
                      <p className="text-crest-deep/80 text-sm mt-2 leading-relaxed">
                        Send us a photo of the damage and we will tell you which one actually makes
                        sense — no pressure, no upselling what you do not need.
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