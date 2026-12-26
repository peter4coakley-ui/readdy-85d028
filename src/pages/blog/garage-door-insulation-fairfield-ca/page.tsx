import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post =
  blogPosts.find((p) => p.slug === "/blog/garage-door-insulation-fairfield-ca") ||
  blogPosts[blogPosts.length - 1];

const faqs = [
  {
    q: "Can I insulate a garage door I already have?",
    a: "Sometimes, but it depends on the door. A rigid foam kit can be fitted into the recesses of a pan-style steel door that has them, and it will take some of the sting out of summer heat. What a kit cannot do is turn a hollow uninsulated door into an insulated one — there is no sealed core, and the panel edges and stiles stay as conductive as they were. On a door without recessed panels, or one with a vinyl back, there is often nowhere sensible to fit a kit at all.",
  },
  {
    q: "Does insulating the door make the garage itself cool?",
    a: "No, and it is worth being clear about that before you spend anything. An insulated door slows heat transfer through the door only. A garage still has an uninsulated slab, often uninsulated exterior walls, and a roof that bakes. What an insulated door realistically does is stop the door being the biggest radiator in the room on a hot afternoon — which is why it helps most when the garage shares a wall or ceiling with living space.",
  },
  {
    q: "Will an insulated door work with my existing opener?",
    a: "That is the question we check before recommending an insulated door. Insulated panels are heavier than hollow ones, and the springs are matched to the door's weight. A heavier door on springs sized for the old one will strain the opener, land hard, and wear the springs out early. The door and springs are matched as a pair, and if the extra weight pushes past what the existing opener is rated for, the opener changes too — better to know that up front than after the door is hanging.",
  },
  {
    q: "Is insulation worth it on a detached garage?",
    a: "Usually not on its own. If the building is unheated, unventilated and used for storage, the air inside is going to reach roughly the same temperature as outside regardless of what the door is made of — so the door is not the variable. Spend the money on sealing the gaps around the door and the roof line first. If you heat the space, work in it year-round, or keep anything temperature-sensitive in it, the calculation changes.",
  },
];

export default function GarageDoorInsulationPost() {
  return (
    <div className="bg-crest-cream">
      <JsonLd
        data={buildBlogPostSchema({
          slug: post.slug,
          headline: "Garage Door Insulation in Fairfield, CA: Is It Worth It?",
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
                <span className="text-white whitespace-nowrap">Insulation</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Buying Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Garage Door Insulation in Fairfield, CA: Is It Worth It?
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
                  November 25, 2026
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
                    alt="Recently installed garage door on a Fairfield home, seen from the driveway"
                    title="Garage Door Insulation Fairfield CA — Golden Coast Doors"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      For an attached garage that shares a wall or ceiling with living space, an
                      insulated garage door is usually worth it: it slows heat moving through the
                      door into the house and makes the garage noticeably quieter. For a detached,
                      unheated garage used only for storage, the payback is usually small — sealing
                      the gaps around a door and closing up a draughty seal will do more for the
                      space, and cost far less, than the foam inside a panel.
                    </p>
                  </div>
                </FadeUp>

                {/* Section 1 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What an Insulated Garage Door Actually Is
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    The phrase gets used loosely, and the two things it refers to are not the same
                    product. This is the distinction that decides whether you are buying a
                    meaningful improvement or a cosmetic one:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "A door built with an insulated core",
                        "Manufactured with foam bonded inside each section — either injected into a sandwich panel with a steel skin on both faces, or a rigid foam core set into the section. The core is continuous inside the panel and the section is closed, so there is no open cavity for air to move through. This is what people mean by an insulated door, and it is a property of the door itself, not something added later.",
                      ],
                      [
                        "A DIY insulation kit",
                        "Rigid foam boards cut to fit the recesses of an existing pan-style door, usually held with clips or adhesive. It does add something — the recesses stop being thin single-sheet steel — but the panel edges, the stiles and the joints between sections are unchanged. A kit is a partial measure, and it is the honest way to describe it.",
                      ],
                      [
                        "R-value, in plain terms",
                        "R-value is a measure of how well a material resists heat passing through it — higher means more resistance. It is not a rating of the whole garage, and it is not the only thing that matters, because heat also moves through the door's frame edges, the gaps around it, and the slab underneath. A high R-value on a door with a failed bottom seal is not doing the job people bought it for.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    One practical consequence: you cannot insulate a door that has no cavity to
                    insulate. On a hollow pan door with no recessed profile, or one with a flat vinyl
                    back, there is often nowhere for a kit to sit. That is a limit of the door, not
                    of the kit — and it is usually the point at which replacing the door becomes the
                    real answer. Our{" "}
                    <Link
                      to="/blog/garage-door-materials-comparison"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      comparison of garage door materials
                    </Link>{" "}
                    covers how steel, wood, aluminum and full-view glass each handle this
                    differently.
                  </p>
                </FadeUp>

                {/* Section 2 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    When Insulation Is Worth the Money
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Insulation earns its place when the garage is connected to something you are
                    trying to keep comfortable. These are the situations where we would recommend it
                    without hesitation:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "The garage is attached and shares a wall or ceiling with living space",
                        "This is the main case. On a hot Fairfield afternoon a large uninsulated door faces the sun and heats up, and that heat moves through the shared wall into a bedroom, a hallway or a laundry room on the other side. An insulated door reduces that transfer. It does not make the house cool on its own, but it removes one large, avoidable source of heat gain — and in winter it works the same way in reverse.",
                      ],
                      [
                        "There is a room above the garage",
                        "A bonus room, office or guest room over the garage sits directly above a large volume of air that the door is heating or cooling. That room is usually the hardest one in the house to keep comfortable, for exactly this reason. An insulated door plus insulation in the garage ceiling is the combination that actually moves the needle.",
                      ],
                      [
                        "The garage is used as a workshop, gym or home office",
                        "If someone spends real time out there, the door stops being a wall and starts being the room's biggest surface. Insulation makes it usable in summer and less punishing in winter, and it takes the edge off the noise of the street or the door itself.",
                      ],
                      [
                        "The door faces west or south and bakes in summer",
                        "Afternoon sun on a west-facing door is the worst case in this region. If the door is hot to the touch on a July afternoon, the heat is going somewhere — into the garage, and through the shared wall from there. This is the scenario where people notice the difference most quickly.",
                      ],
                      [
                        "Noise is part of the problem",
                        "An insulated panel is denser than a hollow one, so it transmits less sound. On a door under a bedroom, that is often the thing the homeowner actually cares about more than the temperature.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Section 3 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    When It Is Not Worth It
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    We would rather tell you not to spend the money than sell a door that will not do
                    what you expect. These are the cases where insulation is usually the wrong first
                    move:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "A detached, unheated garage used for storage",
                        "The air inside will track the outside temperature almost regardless of the door, because the walls, roof and slab are not insulated either. Insulating only the door changes very little. The money goes further on sealing gaps and sorting the roof line.",
                      ],
                      [
                        "A vented garage",
                        "Some garages are vented by design and some are vented accidentally — open eaves, gaps at the roof line, a vent that was never closed. Whatever the door is made of, the air is being exchanged. Insulate the door first and you have bought a better door, not a warmer room.",
                      ],
                      [
                        "A door that is already at the end of its life",
                        "If the panels are rusted through at the bottom, the sections are bent, the springs are tired and the opener is old, adding insulation is spending money on the wrong part. That is a replacement decision, and the insulation comes with it.",
                      ],
                      [
                        "A door with a failing seal or a bad fit",
                        "This is the most common mistake we see. Air moves through the gaps around a door far faster than it moves through the panel. If you can see daylight under the door or feel a draught at the sides, fix that first — it is a fraction of the cost.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Section 4 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Insulation vs. Sealing: Which One Actually Stops the Heat
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Heat gets into a garage two ways: through the door material, and around the door
                    through gaps. They are different problems with different fixes, and the second
                    one is usually both cheaper and bigger.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A bottom seal that has gone hard and no longer contacts the floor, side stop
                    molding that has pulled away from the jamb, a door that stops slightly high, or a
                    door that lands crooked because a roller is worn — all of these let outside air
                    straight in. That air does not care what the panel core is made of. Before
                    pricing an insulated door, we look at the seal and the fit, because on a lot of
                    homes that is where the actual discomfort is coming from.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    If you want to check this yourself, close the door, turn the garage lights off
                    and look at the bottom edge from floor level. Any daylight is a gap. Our guide to{" "}
                    <Link
                      to="/blog/garage-door-weather-seal-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door weather seal replacement
                    </Link>{" "}
                    walks through the rest of the checks, including the ones most people miss.
                  </p>
                  <div className="mt-6 bg-white border-l-4 border-crest-lime rounded-lg p-5">
                    <p className="text-crest-deep/80 text-sm leading-relaxed">
                      <strong className="text-crest-deep">The order that makes sense:</strong> seal
                      the gaps first, then decide about the door. If the garage is still
                      uncomfortable after the seal and the fit are sorted, insulation is probably the
                      right next step. Doing it the other way round is how people end up with a new
                      insulated door and the same draught they started with.
                    </p>
                  </div>
                </FadeUp>

                {/* Section 5 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What to Check Before You Upgrade or Replace
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    An insulated door is heavier than the hollow door it replaces, and that weight has
                    consequences through the whole system. These are the things we check in a free
                    estimate before anything is ordered:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Door weight and spring balance. Springs are matched to the weight of the door. A heavier door on springs sized for the old one will feel heavy, land hard, and wear the springs out early. The springs get sized for the new door, and the door is balanced and tested before it is handed over.",
                      "Opener capacity. A heavier door asks more of the opener. If the existing unit is already near the end of what it can pull, or is older and tired, the honest recommendation is to change it at the same time rather than let it strain.",
                      "Panel material and how it is built. Steel with a bonded core, wood with a core, aluminum and full-view glass all behave differently — and a glass door is a different conversation entirely, since the panels are largely glazing.",
                      "Fit and clearance. Insulated sections are thicker than hollow ones. That affects the track, the headroom above the door and the space behind it, and it is the kind of thing that is easy to order wrong.",
                      "The opening itself. An out-of-square opening, a settled slab or a damaged jamb will show up once the new door is hung. Better to measure properly and know first.",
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
                </FadeUp>

                {/* Section 6 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    When to Call a Pro Instead of Adding a Kit
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A foam kit is one of the few garage door jobs a homeowner can reasonably do. It
                    stops being reasonable in these situations:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "The door already feels heavy or lands hard",
                        "That is a spring or balance problem, and adding weight on top of it makes it worse. This needs to be looked at before anything else is added to the door.",
                      ],
                      [
                        "The door does not seal against the floor or the jambs",
                        "A kit will not fix a draught. The gap needs diagnosing — it could be the seal, the down-limit, a worn roller or the slab — and the fix is usually cheap once it is identified.",
                      ],
                      [
                        "The panels are rusted, bent or delaminating",
                        "Adding foam to failing panels is money into something that is already going. On steel doors, rust at the bottom seam is the usual sign that the section itself is the problem.",
                      ],
                      [
                        "You are not sure the door can take the extra weight",
                        "If the opener is older, the springs are original, or the door has never been balanced properly, the honest answer is to have it looked at rather than guess.",
                      ],
                      [
                        "You are weighing a kit against a new insulated door",
                        "This is worth a conversation rather than a purchase. The right answer depends on the door's age, its condition, how long you plan to stay, and whether the door is the thing actually causing the discomfort.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    When we install a door, the old one is hauled away, the new door is hung and
                    balanced, the springs are matched to its weight, the opener and remotes are
                    programmed, and we do a final walkthrough testing everything before leaving. If
                    the insulation question is really a "is my current door worth keeping" question,
                    that walkthrough is where it gets answered honestly.
                  </p>
                </FadeUp>

                {/* Service area */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Garage Door Insulation and Installation in Fairfield
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Golden Coast Doors is a licensed and insured, family-owned garage door company
                    based in Fairfield, California. We install steel, aluminum, wood and full-view
                    glass doors with{" "}
                    <Link
                      to="/services"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door services
                    </Link>{" "}
                    covering new installation, repair, opener installation and repair, torsion and
                    extension spring replacement with high-cycle springs, cable and roller service,
                    and annual preventive maintenance including inspection, lubrication, balance
                    check and safety sensor testing.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Estimates are free, and emergency calls — broken springs and doors off track —
                    are prioritised for same-day service. If you are not sure whether your door can
                    take insulation, whether a kit is worth it, or whether the draught you are
                    feeling is a seal problem, call or text and describe what you have. We will tell
                    you which of those it is.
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
                      Not sure if insulation is the answer?
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Tell us what the garage actually feels like and what is above it, and we will
                      tell you honestly whether you are looking at a door problem, a seal problem, or
                      something that is not worth spending on. Free estimates across Fairfield and
                      the Bay Area.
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