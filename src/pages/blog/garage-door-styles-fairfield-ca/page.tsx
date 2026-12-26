import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post =
  blogPosts.find((p) => p.slug === "/blog/garage-door-styles-fairfield-ca") ||
  blogPosts[blogPosts.length - 1];

const linkClass =
  "text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime";

const styles = [
  {
    icon: "ri-home-heart-line",
    name: "Carriage House",
    matches: "Matches traditional, craftsman and farmhouse-style homes.",
    body: "A carriage house door is built to look like a pair of old swing-out barn doors, with vertical boards, a cross-buck or arched top, and decorative strap hinges and handles that are purely cosmetic. On a Fairfield-area street of craftsman bungalows or homes with visible gable trim, it is the style that looks like it was always meant to be there. On a flat-faced contemporary house, it reads as decoration sitting in front of a wall.",
    note: "Best when: the house has visible wood or trim detailing, a pitched roof, and an entry that already leans traditional.",
  },
  {
    icon: "ri-layout-top-line",
    name: "Classic Raised Panel",
    matches: "Matches classic suburban and tract homes of most eras.",
    body: "Four raised rectangular panels in a row, repeated up the door. It is the default because it works almost everywhere — it reads as clean and familiar on a ranch, a two-story traditional, or a stucco suburban home, and it takes color changes well. The thing that separates a good raised panel door from a cheap-looking one is not the pattern: it is the depth of the panel stamping, the thickness of the steel, and whether the sections line up cleanly when the door is closed.",
    note: "Best when: you want the door to blend with the house rather than be the feature, especially on a street where every house has one.",
  },
  {
    icon: "ri-window-line",
    name: "Modern Full-View Glass",
    matches: "Matches modern, contemporary and remodeled homes.",
    body: "An aluminum frame filled with panels of glass, either full height or with a solid bottom rail. It turns the largest wall on the front of the house into a window, which changes the whole facade more than any other option. On a modern home with flat planes and dark trim, it looks intentional. On a traditional house with shutters and a pitched roof, it usually looks like the wrong decade arrived in the driveway.",
    note: "Best when: the house is genuinely modern, the garage faces the street, and you want light rather than a solid wall.",
  },
  {
    icon: "ri-hammer-line",
    name: "Custom Wood",
    matches: "Matches heritage homes and high-end or one-off builds.",
    body: "Real wood, built to the opening rather than picked from a size chart. It can carry arches, custom spacing, non-standard heights and a stain that matches the rest of the exterior exactly. This is the style that solves problems — an out-of-square opening on an older home, an unusual width, a period look that no stamped steel door reproduces. It is also the one that asks the most from you afterward, because a wood door is a finish that has to be maintained, not a surface that stays finished.",
    note: "Best when: the house has real architectural character, or the opening will not accept a standard size cleanly.",
  },
];

const faqs = [
  {
    q: "Do I need to match my neighbors' garage doors?",
    a: "You do not have to match them, but you should not fight the street either. On a tract street where every house has the same raised panel door in the same color, a full-view glass door will stand out — which is either the point or the problem, depending on what you want. The usual middle ground is to keep the same style family and change the color, the window row or the panel depth. That reads as considered rather than random, and it is far less likely to cause an issue at resale.",
  },
  {
    q: "Can I add windows to the door I already have?",
    a: "No — windows are part of the section, not something that gets cut in afterward. The glazing sits in a factory frame inside the panel, and cutting a top section in place would destroy its structure and its finish. The realistic options are a new top section, if the manufacturer still makes a matching profile for your door, or a new door. We will tell you which one actually applies once we know the make and model.",
  },
  {
    q: "Will a glass door make the garage too hot in summer?",
    a: "It can, and it depends on the glazing. Clear glass in a west-facing door will let in a lot of afternoon heat, which is why frosted, tinted and insulated glass units exist. Frosted glass is the usual choice here anyway, because privacy matters more than the view in most Fairfield garages. If the garage shares a wall with living space and gets direct afternoon sun, that is a conversation to have before ordering rather than after.",
  },
  {
    q: "Does changing the style of my door mean changing the opener?",
    a: "Not automatically, but it is worth checking before you order. A different style usually means a different door weight, and the springs are matched to that weight. If the new door is heavier than the old one and the opener is already old or working near its limit, the honest recommendation is to change it at the same time. If the weight is close and the opener is healthy, it stays. We measure and check that during the free estimate.",
  },
];

export default function GarageDoorStylesPost() {
  return (
    <div className="bg-crest-cream">
      <JsonLd
        data={buildBlogPostSchema({
          slug: post.slug,
          headline: "Garage Door Styles in Fairfield, CA: Which Fits Your Home?",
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
                <span className="text-white whitespace-nowrap">Garage Door Styles</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Buying Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Garage Door Styles in Fairfield, CA: Which Fits Your Home?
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
                  December 3, 2026
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <i className="ri-time-line text-crest-lime"></i>
                  9 min read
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
                    alt="Installed garage door on a Fairfield, CA home, showing the finished panel style and trim"
                    title="Garage Door Styles in Fairfield, CA — Golden Coast Doors"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      Pick the style that matches your house and your street first, then narrow it by
                      material, glazing and how much upkeep you actually want. Carriage house suits
                      traditional and craftsman homes, a classic raised panel suits the ordinary
                      suburban house, full-view glass suits a genuinely modern home, and custom wood
                      is for heritage or high-end looks where nothing off the shelf will do. Style is
                      the decision that is hardest to undo later, so it should be made before the
                      material conversation, not after it.
                    </p>
                  </div>
                </FadeUp>

                {/* The four styles */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    The Four Styles We Install, and What Each Does to a House
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    These are the four we install across Fairfield and the wider Bay Area. A garage
                    door is the largest single surface on the front of most homes, so the style
                    choice does more to the look of the house than the color of the paint does.
                  </p>
                  <div className="mt-5 space-y-5">
                    {styles.map((s) => (
                      <div key={s.name} className="bg-white border border-black/5 rounded-lg p-5">
                        <div className="flex items-center gap-3">
                          <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime shrink-0">
                            <i className={s.icon}></i>
                          </span>
                          <h3 className="font-display text-lg md:text-xl text-crest-deep">
                            {s.name}
                          </h3>
                        </div>
                        <p className="text-crest-deep/60 text-xs font-semibold uppercase tracking-wider mt-4">
                          {s.matches}
                        </p>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{s.body}</p>
                        <p className="text-crest-deep/80 text-sm leading-relaxed mt-3 border-t border-black/5 pt-3">
                          <strong className="text-crest-deep">{s.note.split(":")[0]}:</strong>
                          {s.note.split(":").slice(1).join(":")}
                        </p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Start with the house */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Start With the House, Not the Catalog
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    The most common mistake we see is choosing a door from a photo of a different
                    house. A style that looks great in a brochure was photographed on a home built
                    for it — and the same door on a house with different proportions reads completely
                    differently from the street.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Three things decide whether a style belongs on your house:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      [
                        "The roofline and trim",
                        "A pitched roof with visible gable trim pulls toward carriage house. A flat or low-slope front pulls toward a flush or glass door. If the house has painted wood trim and a porch, a stamped carriage door looks at home. If the front elevation is stucco with no trim, a raised panel is usually the safer read.",
                      ],
                      [
                        "The proportions of the opening",
                        "A single-car opening is tall and narrow, so panel patterns that repeat horizontally look different on it than on a wide double door. A wide two-car opening gives you room for a panel layout that reads as intended; a narrow one will crop it. This is why the same door can look balanced on one house and cramped on the next.",
                      ],
                      [
                        "The direction the garage faces",
                        "A garage that faces the street is part of the facade and should be treated like it. A garage tucked down a side drive or facing sideways is barely seen, so spending the design budget there buys you nothing — that is the case where the simplest door in the right color is the right answer.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    If you want to see how these actually land on real houses rather than in a
                    catalog, our{" "}
                    <Link to="/projects" className={linkClass}>
                      completed garage door projects
                    </Link>{" "}
                    are all local homes — carriage house, raised panel, flush and full-view doors
                    photographed on the properties they were installed on.
                  </p>
                </FadeUp>

                {/* HOA */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    HOA and Neighborhood Considerations
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    If your home is in an association, the style decision is not entirely yours, and
                    finding that out after ordering is an expensive way to learn it. Architectural
                    review usually looks at three things on a garage door: the panel style, the color,
                    and whether glazing is allowed or limited to a top row.
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Get the approval before the order, not after",
                        "Most boards want the door manufacturer's spec sheet, the color name or a color chip, and a photo or rendering of the door on the elevation. That is a package we can put together for you — but the approval has to come back before the door is built, because a made-to-order door in the wrong style is yours to keep.",
                      ],
                      [
                        "Some associations limit glazing",
                        "It is fairly common for rules to allow windows only in the top section, or to restrict full-view doors outright on street-facing elevations. If a full-view glass door is what you want, check that first — it is the style most likely to be questioned.",
                      ],
                      [
                        "Even without an HOA, the street matters",
                        "On a street where every house has the same raised panel door, the first thing a buyer notices about a full-view glass door is that it does not match the neighbors. That is not a reason to avoid it if you love it, but it is worth knowing before you commit. Resale is a real consideration on a component this visible.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Climate & maintenance */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Climate and Maintenance: What Fairfield Does to Each Style
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Fairfield sits between two conditions that matter for a garage door. Inland, the
                    summers are hot and a west- or south-facing door takes direct afternoon sun for
                    months. Toward the water in Vallejo, Benicia and the coastal edge of the county,
                    salt air gets into exposed edges and fasteners. Both push you toward the same
                    conclusion about maintenance.
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Stamped steel styles — carriage house and raised panel",
                        "Sun is not the enemy here; finish is. A factory-finished steel door handles heat well, but any scratch or chip that gets through the coating is where rust starts, and on inland homes that tends to happen at the bottom edge where the seal meets the panel. A wash a couple of times a year and touching up chips is the whole job.",
                      ],
                      [
                        "Aluminum and full-view glass",
                        "Aluminum resists rust far better than steel, which is why it holds up near the water. The trade-offs are different: aluminium dings more easily, and the glass needs cleaning and its seals checking over the years. Frosted glass hides water spots better than clear, which is one more reason it is the usual pick.",
                      ],
                      [
                        "Custom wood",
                        "Wood is the one that genuinely asks something of you. It is a finish, not a factory coating, so it needs repainting or re-staining on a routine basis to stay protected — and a west-facing door in Fairfield sun will tell you when it is due by starting to fade or crack. Skip it and the wood starts taking on moisture at the bottom edge, which is where real damage begins.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    Whichever style you choose, the door sits on the same hardware, and that is what
                    keeps it working. Springs, cables, rollers and the balance of the door are
                    separate from the panel — which is why our{" "}
                    <Link to="/services" className={linkClass}>
                      garage door services
                    </Link>{" "}
                    include annual tune-ups with inspection, lubrication, a balance check and safety
                    sensor testing alongside installation, repair and spring replacement.
                  </p>
                </FadeUp>

                {/* Glazing */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Glazing and Privacy: The Trade-offs Nobody Warns You About
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Windows change the door more than people expect, in both directions. They add
                    light and break up a large flat surface, which is why a top row of windows can
                    make an ordinary raised panel door look considerably more expensive. They also
                    let people see in.
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Clear glass is a window into your garage",
                        "If the garage is where the bikes, tools and boxes live, clear glass means the street can see all of it every evening. Most homeowners who choose clear glass end up covering it from the inside within a year.",
                      ],
                      [
                        "Frosted glass solves privacy and softens the light",
                        "Frosted or obscure glazing lets daylight through without showing the contents of the garage, and it hides water spots and dust better than clear. On full-view doors it is the standard choice for exactly this reason — and on a Bay Area street it also stops a glass door reading as a showroom window.",
                      ],
                      [
                        "A top row only is the compromise",
                        "If you want the look of glazing without the exposure, a single row of windows in the top section gives you most of the visual benefit. It is also the version most likely to pass architectural review where full-view doors are restricted.",
                      ],
                      [
                        "Glass and heat",
                        "Clear glass in a west-facing door lets in afternoon sun, and that heat goes into the garage. Frosted or tinted glazing and insulated glass units reduce it. If the garage shares a wall with living space, this is worth deciding deliberately rather than discovering in July.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Lead times */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Standard vs. Custom: Lead Times and What Changes
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Style choice and lead time are connected, and it is the part people are most
                    often surprised by. A standard door in a standard size, in a color and style the
                    manufacturer stocks, is typically a 1–3 day turnaround on the install. A custom
                    door — a non-standard width or height, a specific wood, a profile built to your
                    opening — runs 4–8 weeks, because it is being made rather than pulled from a
                    warehouse.
                  </p>
                  <div className="mt-5 bg-white border-l-4 border-crest-lime rounded-lg p-5">
                    <p className="text-crest-deep/80 text-sm leading-relaxed">
                      <strong className="text-crest-deep">The practical implication:</strong> if there
                      is any chance the opening is an odd size or the house will need custom sizing,
                      find that out at the estimate rather than at the order. Measuring first is what
                      keeps a straightforward replacement from turning into a six-week wait.
                    </p>
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    Custom sizing is not only for high-end homes. On older Fairfield properties
                    where nothing is quite square, a standard door can leave uneven gaps at the jambs
                    that no amount of adjusting fully hides. In that situation the custom option is
                    solving a fit problem rather than a taste problem.
                  </p>
                </FadeUp>

                {/* Process */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What Happens Once You Have Picked a Style
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Once the style is settled, the install itself is the straightforward part. Here is
                    how it runs, and where the decisions come back around:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "We measure the actual opening, headroom and side clearance — not just the nominal size — and check the existing springs and opener against the weight of the door you have chosen.",
                      "We confirm the style, color and glazing against the opening and, if there is an association, against the approval that came back.",
                      "On install day we remove the old door, tracks and hardware and haul all of it away for disposal as part of the job.",
                      "We hang the new door, fit and match the springs to its weight, and fine-tune the balance and travel so it moves smoothly by hand.",
                      "We program the opener and remotes, test the safety reverse and sensors, and finish with a walkthrough where every function is checked before we leave.",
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
                    That sequence is the same every time — you can read the longer version on our{" "}
                    <Link to="/process" className={linkClass}>
                      four-step garage door process
                    </Link>
                    . If you are still working out what will actually fit the front of your house, our{" "}
                    <Link
                      to="/blog/garage-door-materials-comparison"
                      className={linkClass}
                    >
                      garage door materials comparison
                    </Link>{" "}
                    covers how steel, aluminum, wood and full-view glass each behave once the style is
                    chosen, and the{" "}
                    <Link to="/blog" className={linkClass}>
                      rest of our garage door guides
                    </Link>{" "}
                    go deeper on maintenance, repairs and what to watch for.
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
                      Want a straight answer on which style suits your house?
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Send us a photo of your home from the street and we will tell you which of these
                      four styles we would put on it, and why — with a free estimate across Fairfield
                      and the surrounding Bay Area. Call or text (707) 419-0434, or email{" "}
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
                      <h3 className="font-display text-lg">Torn between two styles?</h3>
                      <p className="text-crest-deep/80 text-sm mt-2 leading-relaxed">
                        Text us a photo of the front of your house and we will tell you which one we
                        would put on it — no pressure, no upselling.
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