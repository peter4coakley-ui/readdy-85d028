import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post = blogPosts[11];

const linkClass =
  "text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime";

const materials = [
  {
    icon: "ri-shield-check-line",
    title: "Steel",
    bestFor: "Best for most Fairfield homes — the all-around workhorse.",
    body: "Steel is the material we install most often, and for good reason. It stands up to daily use, holds up in the sun, and asks for almost nothing in return beyond a wipe-down now and then. It's available with insulation and in a huge range of colors, panel profiles, and window options, so it can read as traditional, carriage house, or modern depending on what you pick.",
    points: [
      "Durability: excellent for everyday residential use",
      "Maintenance: very low — an occasional wash is about it",
      "Insulation: available, and worth considering on an attached garage",
      "Watch for: thinner-gauge steel dents more easily than heavier-gauge steel",
    ],
  },
  {
    icon: "ri-home-heart-line",
    title: "Wood",
    bestFor: "Best for homeowners who want a custom, handcrafted look.",
    body: "Nothing looks quite like real wood. It can be built to your exact dimensions, stained or painted to your taste, and detailed with trim, arches, or carriage hardware that steel can't match. The trade-off is upkeep — wood is a living finish that needs regular painting or staining to stay protected, and it will show the effects of sun and damp far sooner than a factory-finished door.",
    points: [
      "Durability: solid and repairable, but requires protection",
      "Maintenance: the highest of the four — plan on routine re-finishing",
      "Insulation: depends heavily on the door's construction",
      "Watch for: moisture near the bottom edge and sun exposure on the face",
    ],
  },
  {
    icon: "ri-layout-masonry-line",
    title: "Aluminum",
    bestFor: "Best for lightweight, low-maintenance modern doors.",
    body: "Aluminum is light, so it puts less strain on the springs and opener, and it resists rust better than steel — a real plus in coastal air. It takes a clean, slim frame beautifully and is the natural companion to glass panels. The one thing to know is that it's a softer metal, so a heavy knock is more likely to leave a mark than on a steel door.",
    points: [
      "Durability: strong rust resistance, softer surface",
      "Maintenance: minimal, and it never needs finishing",
      "Weight: light, which is easy on hardware and openers",
      "Watch for: dings from bikes, tools, and bumpers",
    ],
  },
  {
    icon: "ri-window-line",
    title: "Full-view glass",
    bestFor: "Best for modern and contemporary homes that want light and clean lines.",
    body: "A full-view door is an aluminum frame filled with panels of glass, sometimes frosted or tinted for privacy. It turns the garage from a closed wall into a wall of windows, which is why it's so popular on contemporary builds and remodels. It's a design statement more than a budget choice, and frosting or tint is what keeps it from feeling like a showroom.",
    points: [
      "Durability: solid frames, but glass needs care",
      "Maintenance: glass cleaner, and a check of seals over time",
      "Appearance: the most dramatic change you can make to a facade",
      "Watch for: privacy and glare — frosting solves both in most homes",
    ],
  },
];

export default function GarageDoorMaterialsComparisonPost() {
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
                <span className="text-white whitespace-nowrap">Garage Door Materials</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Buying Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Garage Door Materials Compared: Steel, Wood, Aluminum &amp; Glass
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
                  October 20, 2026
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
                    alt="Newly installed garage door in Fairfield, CA showing the finished panel and window detail"
                    title="Garage Door Materials Comparison — Golden Coast Doors Fairfield CA"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      The short answer: <strong>steel</strong> is the right call for most
                      Fairfield homes because it's durable, low-maintenance, and available with
                      insulation and just about any color or style. <strong>Wood</strong> is for
                      homeowners who want a custom, handcrafted look and don't mind the upkeep.{" "}
                      <strong>Aluminum and full-view glass</strong> are for modern and
                      contemporary homes that want clean lines and daylight. Everything below is
                      how those four actually behave on a real house — not on a spec sheet.
                    </p>
                  </div>
                </FadeUp>

                {/* The four materials */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    The Four Materials We Install
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    These are the four we install across Fairfield and the wider Bay Area. Each
                    one solves a different problem, so the right pick starts with what you
                    actually want the door to do.
                  </p>
                  <div className="mt-5 space-y-5">
                    {materials.map((m) => (
                      <div key={m.title} className="bg-white border border-black/5 rounded-lg p-5">
                        <div className="flex items-center gap-3">
                          <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime shrink-0">
                            <i className={m.icon}></i>
                          </span>
                          <h3 className="font-display text-lg md:text-xl text-crest-deep">
                            {m.title}
                          </h3>
                        </div>
                        <p className="text-crest-deep/60 text-xs font-semibold uppercase tracking-wider mt-4">
                          {m.bestFor}
                        </p>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{m.body}</p>
                        <ul className="mt-4 space-y-1.5">
                          {m.points.map((p) => (
                            <li
                              key={p}
                              className="flex items-start gap-2 text-sm text-crest-deep/70"
                            >
                              <i className="ri-check-line text-crest-lime mt-0.5 shrink-0"></i>
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Climate */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    How the Fairfield and Bay Area Climate Affects the Choice
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Where you live should genuinely sway the decision, and Fairfield sits in a
                    spot that pulls two directions at once.
                  </p>
                  <div className="mt-5 space-y-5">
                    <div className="bg-white border border-black/5 rounded-lg p-5">
                      <h3 className="font-display text-lg text-crest-deep">
                        If you're closer to the water
                      </h3>
                      <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">
                        Salt air is the quiet enemy of any metal door. Toward Vallejo, Benicia,
                        and the coastal edge of the county, rust finds exposed edges and
                        fasteners faster. That's a point for aluminum, and a point for making
                        sure any steel door you buy is properly finished rather than raw.
                      </p>
                    </div>
                    <div className="bg-white border border-black/5 rounded-lg p-5">
                      <h3 className="font-display text-lg text-crest-deep">
                        If your garage faces the afternoon sun
                      </h3>
                      <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">
                        Fairfield summers are hot, and a west-facing garage door takes the worst
                        of it. That heat builds up inside the garage and puts real stress on a
                        wood finish, which is when paint starts to crack and peel. Steel and
                        aluminum handle the exposure far better, and insulation keeps the room
                        behind the door noticeably calmer.
                      </p>
                    </div>
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    The practical takeaway: coastal homes lean aluminum or well-finished steel,
                    while inland homes with heavy sun lean insulated steel — and wood is a
                    choice you make with your eyes open about re-finishing.
                  </p>
                </FadeUp>

                {/* Beyond material */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What to Weigh Beyond the Material Itself
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Material is the headline, but a few other decisions shape how the door feels
                    day to day and how the finished job looks from the street.
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      [
                        "Insulation",
                        "Worth it if the garage shares a wall with the house or you spend time out there. An insulated door is quieter, sturdier under hand pressure, and takes the edge off summer heat.",
                      ],
                      [
                        "Style and curb appeal",
                        "We work with all brands and styles — modern, traditional, and carriage house. The right style should match the roofline and trim of your house, not fight it.",
                      ],
                      [
                        "Custom color and sizing",
                        "Non-standard openings, low headroom, and color matching are all solvable. Custom sizing matters more than people expect on older Fairfield homes where nothing is quite square.",
                      ],
                      [
                        "Opener compatibility",
                        "A new door changes the weight and balance the opener has to manage. If your opener is older, we'll tell you honestly whether it can stay or should be replaced at the same time.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Process */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    How the Replacement and Install Process Works
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Once you've picked a material, the install itself is straightforward. Here's
                    what a replacement looks like from start to finish:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "We measure the actual opening, headroom, and side clearance — not just the nominal size — so the new door fits properly.",
                      "We remove the old door, tracks, and hardware, and haul all of it away for disposal as part of the job.",
                      "We install the new door, springs, and track, then fine-tune the balance and travel so it opens and closes smoothly by hand.",
                      "We check the opener and safety sensors against the new door and confirm everything works together before we leave.",
                    ].map((step, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-4 bg-white border border-black/5 rounded-lg p-5"
                      >
                        <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep text-sm font-semibold">
                          {i + 1}
                        </span>
                        <p className="text-crest-deep/75 text-sm leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    Old door removal and disposal is included — you don't come home to a stack of
                    panels in the driveway. You can see the full range of what we handle on our{" "}
                    <Link to="/services" className={linkClass}>
                      garage door services
                    </Link>{" "}
                    page, and browse{" "}
                    <Link to="/blog" className={linkClass}>
                      more of our garage door guides
                    </Link>{" "}
                    if you're still weighing options.
                  </p>
                </FadeUp>

                {/* CTA */}
                <FadeUp>
                  <div className="mt-12 bg-crest-deep rounded-xl p-8 md:p-10">
                    <h2 className="font-display text-2xl md:text-3xl text-white">
                      Want a straight answer on which door fits your house?
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Tell us what your home looks like and how you use the garage, and we'll give
                      you an honest recommendation across steel, aluminum, wood, or full-view
                      glass — with a free estimate for Fairfield and the wider Bay Area.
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
                      <h3 className="font-display text-lg">Not sure which material?</h3>
                      <p className="text-crest-deep/80 text-sm mt-2 leading-relaxed">
                        Call or text us with a photo of your house and we'll tell you what we'd
                        put on it — no pressure, no upselling.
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