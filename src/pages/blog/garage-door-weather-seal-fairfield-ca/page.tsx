import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post =
  blogPosts.find((p) => p.slug === "/blog/garage-door-weather-seal-fairfield-ca") ||
  blogPosts[blogPosts.length - 1];

const faqs = [
  {
    q: "Can the bottom seal be replaced without replacing the door?",
    a: "In most cases, yes. The bottom seal slides into a metal retainer on the bottom section, so it can be pulled out and a new one fed in without touching the door panels. What changes the answer is the condition of the bottom section itself — if the bottom panel is rusted through, the bottom rail is rotted on a wood door, or the retainer is crushed, the seal has nothing solid to grip and the honest fix is a repair rather than a seal swap.",
  },
  {
    q: "How often should a garage door bottom seal be replaced?",
    a: "There is no fixed interval — it depends on sun exposure, how often the door runs, and whether the door is closing squarely. A door on the west side of a house that gets direct afternoon sun will harden faster than a shaded one. In practice the seal tells you: when it stops flexing, cracks at the fold, tears at the edge, or you can see daylight under a closed door, it is due.",
  },
  {
    q: "Will a new seal stop water coming into the garage?",
    a: "It stops the water that is coming in under the door, which is the most common path during wind-driven rain. It will not fix water coming in through the walls, under the slab, through a failing service door, or running down a sloped driveway against the door. If you have water pooling at the sides rather than across the threshold, a new bottom seal alone will not solve it.",
  },
  {
    q: "Is replacing a weather seal a DIY job?",
    a: "The bottom seal itself is one of the few genuinely reasonable DIY jobs — it is a sliding strip, not a tensioned part. What is not reasonable is diagnosing why the old one failed. If the seal wore out because the door is stopping too high, running unevenly, or the bottom section is bent, putting a new strip in will simply wear out the same way. That is the part worth having looked at.",
  },
];

export default function GarageDoorWeatherSealPost() {
  return (
    <div className="bg-crest-cream">
      <JsonLd
        data={buildBlogPostSchema({
          slug: post.slug,
          headline:
            "Garage Door Weather Seal Replacement in Fairfield, CA: A Pre-Rainy-Season Guide",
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
                <span className="text-white whitespace-nowrap">Weather Seal</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Repair Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Garage Door Weather Seal Replacement in Fairfield, CA: A Pre-Rainy-Season Guide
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
                  November 18, 2026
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
                    alt="Garage door closed against the concrete floor, where the bottom weather seal sits"
                    title="Garage Door Weather Seal Replacement Fairfield CA — Golden Coast Doors"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      The weather seal is the flexible strip along the bottom of the door — the part
                      that presses against the floor and keeps rain, wind, leaves and cold air
                      outside. It needs replacing when it has gone stiff, cracked, torn, pulled out
                      of its retainer, or when you can see daylight under a fully closed door. The
                      test takes a minute and needs no tools: close the door, get down at floor
                      level, and look. If light comes through, so will water — and the rainy season
                      is the wrong time to find that out.
                    </p>
                  </div>
                </FadeUp>

                {/* Section 1 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    There Is More Than One Seal on a Garage Door
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    When people say the garage door seal is failing, they almost always mean the
                    bottom one — but a door has a few, and they fail for different reasons. Knowing
                    which one is letting water in changes whether it is a ten-minute swap or a
                    repair:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "The bottom seal (also called the bottom astragal)",
                        "A flexible U- or T-shaped strip that slides into a metal retainer on the bottom section of the door. This is the one that takes the daily wear — it lands on concrete every time the door closes. When it hardens or tears, water blows in under the door across the whole width.",
                      ],
                      [
                        "The perimeter seal (stop molding)",
                        "The strips down each side of the opening and across the top, usually nailed or screwed to the jamb. These stop wind-driven rain from coming in around the door's edges rather than under it. They warp, split and pull away over time.",
                      ],
                      [
                        "The threshold or floor line",
                        "The concrete lip the door closes onto. On older Fairfield homes this can be chipped, uneven, or sloped, and no seal can sit tight against a surface that is not flat. That is the one case where a seal swap alone will not stop the water.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Section 2 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Signs the Bottom Seal Has Failed
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A failing seal is not usually dramatic — it goes gradually, which is exactly why
                    people notice it the first time a storm pushes water across the garage floor.
                    These are the signs worth acting on:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Daylight visible under the door when it is fully closed — the clearest single indicator.",
                      "A dark water line or damp strip on the slab just inside the door after rain, even a light one.",
                      "The seal feels hard, brittle or slick rather than springy when you press it with a thumb.",
                      "Visible cracks at the fold, or a torn or missing section along the edge.",
                      "The strip has pulled partway out of its metal retainer and hangs down on one side.",
                      "Leaves, dust and sometimes pests getting in along the bottom rather than around the sides.",
                      "The door closes but the seal flattens only on one end, leaving a gap at the other.",
                      "A musty smell or damp cardboard in the garage after wet weather — water is getting in somewhere.",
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
                </FadeUp>

                {/* Section 3 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What a Failing Seal Actually Lets In During the Rainy Season
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A gap of a few millimetres sounds trivial until it is being hit by wind-driven
                    rain for months. In practice, this is what a worn bottom seal costs you:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Water on the slab, and whatever is sitting on it",
                        "Water that gets under the door spreads across the concrete. Anything stored on the floor — boxes, tools, a spare mattress, sports gear — sits in it. Most people find out because of the smell rather than because they saw the water.",
                      ],
                      [
                        "Moisture working up into the bottom of the door",
                        "On a steel door this is where rust starts, at the bottom edge and the bottom section's seams. On a wood door it is where the bottom rail starts to take on water and soften. Both are far more expensive than a seal.",
                      ],
                      [
                        "Wind, cold air and dust",
                        "A stiff seal that has shrunk stops sealing against air as well as water. The garage becomes a cold, draughty room, and if there is a room above it, that shows up in comfort and heating.",
                      ],
                      [
                        "Pests and debris",
                        "A gap wide enough for water is wide enough for leaves, and for rodents looking for somewhere dry when the weather turns. This is one of the most common reasons people call us in November.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    Worth being straight about one thing: a new seal fixes water coming in{" "}
                    <em>under the door</em>. It will not fix water coming in through the walls,
                    through a failing service door, or running down a driveway that slopes toward
                    the opening. If the water is pooling at the sides rather than across the
                    threshold, tell us that when you call — it changes the diagnosis.
                  </p>
                </FadeUp>

                {/* Section 4 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Why Seals Fail Here, Specifically
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Fairfield and the surrounding valley get long stretches of strong summer sun
                    followed by a wet winter, and that cycle is hard on rubber and vinyl. The usual
                    causes, roughly in order of how often we see them:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Sun exposure on a west- or south-facing door",
                        "Afternoon sun on the bottom edge of the door bakes the seal until it hardens and stops flexing. A shaded door of the same age often still has a serviceable seal. This is why neighbouring houses can need very different timing.",
                      ],
                      [
                        "Age and simple wear",
                        "Every close lands the seal on concrete. Over years of daily use the fold at the edge develops cracks, then tears, then separates.",
                      ],
                      [
                        "The door closing too high or unevenly",
                        "If the down-limit is set slightly short, the door stops before the seal is compressed against the floor. The seal then never seals, and it also wears differently at one end. This is the failure mode people miss, because the strip itself looks fine — it is the door's travel that is wrong.",
                      ],
                      [
                        "Worn rollers or a door that is out of balance",
                        "A door that lands crooked compresses the seal on one side and leaves a gap on the other. Replacing the strip without addressing the cause just repeats the problem.",
                      ],
                      [
                        "A slab that has settled or chipped",
                        "Concrete moves. A low spot or a chipped lip under the door means the seal cannot reach the floor at that point, no matter how good the strip is.",
                      ],
                      [
                        "The wrong strip installed previously",
                        "Seals come in different profiles and bulk sizes, and one that does not match the retainer will work loose and hang. If yours has already been replaced once and failed quickly, this is a likely reason.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Section 5 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Check It Yourself in Five Minutes
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    None of this involves tools, and it tells you whether you are looking at a seal
                    problem or something more:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Close the door fully, then look along the bottom edge from inside the garage with the lights off — any daylight is a gap.",
                      "Slide a piece of paper under the closed door at several points. It should be gripped. If it slides out freely at one end, the seal is not contacting the floor there.",
                      "Press the seal at three or four points with your thumb. It should spring back. If it crunches or stays flattened, it has hardened.",
                      "Run a hand along the retainer and look for splits, a strip pulled out of the groove, or rust flaking off the metal.",
                      "Watch the door close from the side. If it lands unevenly — one corner reaching the floor first — the seal will keep failing until the door is adjusted.",
                      "Look at the slab directly under the door for a dark, damp strip or a line of staining that follows the width of the door.",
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
                    If the paper test passes everywhere and the strip still looks and feels sound,
                    you probably do not need a new one yet. We would rather tell you that than sell a
                    seal you do not need. Our{" "}
                    <Link
                      to="/blog/garage-door-maintenance-tips"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door maintenance guide
                    </Link>{" "}
                    covers the rest of the twice-yearly checks that keep a door sealing properly.
                  </p>
                </FadeUp>

                {/* Section 6 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    When It Is a Repair, Not Just a Seal
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    This is the part worth reading before you buy a strip online. There are
                    situations where a new seal will not hold, or will not solve the problem at all:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "The bottom section is rusted or rotten",
                        "If the bottom edge of the door has started to go, the retainer has nothing sound to grip. On steel doors, rust at the bottom seam usually means the section needs replacing. On wood doors, a soft bottom rail needs repair, not a new strip over it.",
                      ],
                      [
                        "The retainer itself is bent or crushed",
                        "A dented or distorted retainer will not hold a new strip in place, and it usually means the door has taken an impact at some point.",
                      ],
                      [
                        "The door closes unevenly or the down-limit is off",
                        "This is the most common reason a replacement seal fails again within a season. The strip is fine; the door is stopping in the wrong place. Adjusting the travel, and checking the door's balance while we are there, is the actual fix.",
                      ],
                      [
                        "The slab under the door is uneven",
                        "A low spot means a gap no strip can close. Options range from a different seal profile to addressing the floor line, depending on how bad it is — worth looking at in person rather than guessing.",
                      ],
                      [
                        "Water is coming in somewhere else",
                        "If the moisture appears at the sides of the opening, at the base of a wall, or around a service door, a bottom seal is not the answer.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 bg-white border-l-4 border-crest-lime rounded-lg p-5">
                    <p className="text-crest-deep/80 text-sm leading-relaxed">
                      <strong className="text-crest-deep">A note on timing:</strong> the region's wet
                      season runs from late autumn into spring, so the useful window to deal with a
                      seal is before the first real storm — not during it. Once water has been
                      sitting on the slab for weeks, you are usually fixing more than a seal. Late
                      autumn is also when we get the most calls about gaps and draughts, so booking
                      ahead of the rain is easier than booking in the middle of it.
                    </p>
                  </div>
                </FadeUp>

                {/* Section 7 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    How We Handle a Weather Seal Replacement
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    On a straightforward seal job this is genuinely quick work — but we still check
                    the things that caused the old one to fail, because that is the difference
                    between a seal that lasts and one that comes back next winter:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Measure the opening and the existing retainer profile, so the new strip matches rather than being forced in.",
                      "Check the bottom section and retainer for rust, rot, splits or impact damage before anything is ordered.",
                      "Run the door and watch it close, checking balance and where it lands relative to the floor.",
                      "Remove the old strip, clean out the retainer, and fit the correct profile the full width of the door.",
                      "Adjust the down-limit or note any travel or roller issue that would wear the new seal out the same way.",
                      "Run the door several times, check the seal is contacting the floor evenly, and test the safety reverse before we leave.",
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
                    We work the same way on a seal as on everything else: a free estimate first, an
                    honest explanation of what actually failed, the work done once and done
                    properly, and a final walkthrough where we test the door and talk you through
                    what we did before leaving. We use name-brand seals, springs, openers and
                    hardware rather than cheap imports, and we would rather tell you a seal is fine
                    than replace it.
                  </p>
                </FadeUp>

                {/* Service area */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Weather Seal Replacement Across Fairfield and the Bay Area
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Golden Coast Doors is a licensed and insured, family-owned garage door company
                    based in Fairfield, California. We serve Fairfield and the surrounding Bay Area —
                    Vacaville, Napa, Vallejo, Benicia, Sonoma, Sacramento and the wider region — with{" "}
                    <Link
                      to="/services"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door repair
                    </Link>{" "}
                    including off-track doors, broken panels, damaged sections and weather seal
                    replacement, plus new door installation in steel, aluminum, wood and full-view
                    glass, opener installation and repair, torsion and extension spring replacement
                    with high-cycle springs, cable and roller service, and annual preventive
                    maintenance.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Emergency calls — broken springs and doors off track — are prioritised for
                    same-day service. A weather seal is rarely an emergency, but cold air, draughts
                    and water on the slab are worth sorting before the season turns. If you would
                    rather check a few things yourself first, our{" "}
                    <Link
                      to="/faq"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      frequently asked questions
                    </Link>{" "}
                    cover repair and service basics, and you can always call or text us and describe
                    what you are seeing.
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
                      See daylight under your door?
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Call or message Golden Coast Doors and we will tell you honestly whether you
                      need a new seal, an adjustment, or nothing at all. Free estimates, and we
                      serve Fairfield, Vacaville, Napa, Vallejo, Benicia, Sonoma, Sacramento and the
                      surrounding Bay Area.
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