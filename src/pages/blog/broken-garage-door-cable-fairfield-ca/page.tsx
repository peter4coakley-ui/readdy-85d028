import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post =
  blogPosts.find((p) => p.slug === "/blog/broken-garage-door-cable-fairfield-ca") ||
  blogPosts[blogPosts.length - 1];

const faqs = [
  {
    q: "The door is stuck open and the cable is hanging. What now?",
    a: "Leave it where it is and keep everyone clear of the opening — a door hanging on one cable is being held by less than it was designed for, and the section above your head is the part that drops. Do not pull the manual release and try to walk the door down by hand, and do not prop it with anything. Call (707) 419-0434, tell us the door is open with a broken cable, and we will talk you through keeping the area safe until a technician gets there.",
  },
  {
    q: "Can I lift the door by hand to get my car out?",
    a: "No. With a cable failed, the door is no longer balanced, and the side that lost its cable is being carried by whatever is left. Lifting one side by hand loads the remaining hardware unevenly, and the door can come down or twist off the track while you are under it. It is inconvenient to be without the car, but it is a lot better than a door landing on someone.",
  },
  {
    q: "Does the opener need replacing when a cable breaks?",
    a: "Usually not — the opener is a symptom here, not the cause. What does sometimes get damaged is the opener's drive gear or trolley when it keeps running against a door that cannot move, which is exactly why we tell people to stop pressing the button. We check the opener as part of the repair and will tell you honestly whether it was affected rather than adding it to the job by default.",
  },
];

export default function BrokenGarageDoorCablePost() {
  return (
    <div className="bg-crest-cream">
      <JsonLd
        data={buildBlogPostSchema({
          slug: post.slug,
          headline: "A Snapped Garage Door Cable in Fairfield, CA: What to Do Next",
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
                <span className="text-white whitespace-nowrap">Broken Cable</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Repair Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                A Snapped Garage Door Cable in Fairfield, CA: What to Do Next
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
                  December 24, 2026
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
                    alt="A garage door sitting crooked with its vertical track bent after a hardware failure"
                    title="Snapped Garage Door Cable Repair Fairfield CA — Golden Coast Doors"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      Stop using the door, keep people and cars clear of the opening, and do not
                      attempt to repair or reattach the cable yourself. A garage door cable is
                      carrying the weight of the door in tension — releasing it the wrong way, or
                      letting go of the door while one side is unsupported, can cause serious
                      injury. Leave the door down, or leave it exactly where it stopped, and have a
                      technician replace the cable and rebalance the door before it runs again.
                    </p>
                  </div>
                </FadeUp>

                {/* 1 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What a Garage Door Cable Actually Does
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Most homeowners understand that the springs do the lifting. Less obvious is that
                    the springs alone cannot lift a door evenly — that is the cable's job.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    There are two cables, one on each side. On a torsion spring door they run from
                    the bottom corners of the door up to drums on the shaft above it, winding onto
                    the drums as the door rises. On an extension spring door they run alongside the
                    tracks, tied to the springs that stretch above them. Either way, the cable on
                    each side holds the door's weight in line with the spring on that side, which is
                    why a working door travels level and stops level.
                  </p>
                  <div className="mt-5 bg-crest-deep rounded-lg p-5">
                    <p className="text-white/80 text-sm md:text-base leading-relaxed">
                      <strong className="text-crest-lime">The part that matters here:</strong> a
                      cable is a tension part, not a strap. When one lets go, that side of the door
                      loses its support and the door sits down on the other side, drops, or twists
                      out of the tracks. That is why the door stays unusable rather than just
                      looking a bit off.
                    </p>
                  </div>
                </FadeUp>

                {/* 2 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Signs a Cable Is Failing Before It Snaps
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Cables rarely go without warning. A snapped garage door cable is usually the last
                    stage of something that has been visible for months to anyone looking at the
                    right places:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Frayed strands, especially near the bottom bracket or the drum",
                        "A healthy cable is a tight twist of strands with no loose ends. Once strands start to break, the cable develops a fuzzy or 'birdcaged' look, usually within a foot or two of one of its ends. This is the single most reliable warning sign, and it is visible from the ground with a torch.",
                      ],
                      [
                        "The door sits crooked or low on one side when closed",
                        "If one corner reaches the floor before the other, or one side hangs a couple of centimetres low, that side has lost some of its support. It may be a stretched or slipping cable, or a spring that has weakened — either way the door is no longer balanced.",
                      ],
                      [
                        "Rubbing, grinding or a snag on one side as it travels",
                        "A cable that has come off its drum or jumped a groove drags against the drum or the track. It sounds like metal rubbing on metal, and it will wear through quickly. Continued use is what turns an adjustment into a replacement.",
                      ],
                      [
                        "A gap opening between panels on one side",
                        "When one side of the door takes more load, the sections flex and the seams can open slightly at one edge. On a steel door you may also see a rust streak or bright wear mark appear along the section joint.",
                      ],
                      [
                        "Cable slack, off the drum, or hanging loose",
                        "A cable should be under even tension along its full run. Slack on one side, a loop hanging near the drum, or a cable sitting outside its groove means the door is about to come down unevenly.",
                      ],
                      [
                        "A loud bang from the garage",
                        "A cable failure sounds like a sharp crack rather than a slow grind, and it is often preceded by the door landing heavily or suddenly reversing. If the door also cannot lift or sits heavy, a spring has likely failed at the same time.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    A monthly walk-round with a torch is genuinely worth the two minutes. Look at the
                    two cables where they meet the bottom brackets, then follow each one up to the
                    drum or the spring. Fraying at either end is the point where a cheap
                    replacement becomes an expensive one.
                  </p>
                </FadeUp>

                {/* 3 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    The First Ten Minutes After It Snaps
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    What you do in the first few minutes mostly matters for safety, and the list is
                    short:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Stop pressing the button. If the opener is still trying to drive a door that cannot move, you are adding damage to the opener on top of the cable.",
                      "Keep everyone out of the garage doorway — and that includes pets, which is the part people forget when the door has stopped halfway up.",
                      "Move cars and anything valuable out from under the door if it is up, and don't drive under it to get out if any part of it is hanging.",
                      "Do not cut anything, do not pull the hanging cable, and do not try to untangle it from the drum.",
                      "Do not pull the manual release and try to walk the door down by hand — that is the step people take that leads to a door coming down on them.",
                      "Take a photo of what you can see, and note where the door was when it happened (fully up, half, closed) and whether there was a bang.",
                      "Call (707) 419-0434 with those details. Knowing the door's position, the door type and what the opener was doing lets us arrive with the right cable and hardware.",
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
                  <div className="mt-6 bg-white border-l-4 border-crest-lime rounded-lg p-5">
                    <p className="text-crest-deep/80 text-sm leading-relaxed">
                      <strong className="text-crest-deep">If the door is down and closed,</strong>{" "}
                      you are in the better of the two situations — the garage is secure and nothing
                      is hanging. Leave it closed and book the repair. If you need something out of
                      the garage in the meantime, use a service door rather than the vehicle door.
                    </p>
                  </div>
                </FadeUp>

                {/* 4 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Why This Is Not a Homeowner Job
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    We are not precious about DIY — there are garage door jobs a careful homeowner can
                    do, and our{" "}
                    <Link
                      to="/blog/garage-door-maintenance-tips"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      maintenance guide
                    </Link>{" "}
                    covers plenty of them. Cable work is not on that list, for three reasons:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "The system is holding stored energy",
                        "The springs are wound to roughly counterbalance the door's weight, and the cables are what keep that force travelling evenly. To work on a cable you first have to take that tension off in a controlled way, with the right winding bars and the drum wrap counted correctly. There is no safe improvised version of that step.",
                      ],
                      [
                        "The failure is sudden, not gradual",
                        "Tensioned hardware does not give you a slow warning when it lets go. Winding bars slip, drums spin, and a cable under load can whip. Injuries from this work tend to be to hands, wrists and heads — and they happen to people who were being careful.",
                      ],
                      [
                        "A partial repair fails again",
                        "The most common DIY outcome we see is a new cable fitted to a door that was never rebalanced, on a drum that was never checked, with the original worn rollers still in place. It runs for a while, then fails the same way — and now there is a second problem to solve as well.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    We have written about this before in relation to{" "}
                    <Link
                      to="/blog/garage-door-wont-open-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      a door that will not open
                    </Link>
                    , and the rule is the same: if the problem is in the door's lifting system rather
                    than its controls, it is technician work.
                  </p>
                </FadeUp>

                {/* 5 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Why Cables Fail in the First Place
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    This is the part that decides whether the repair lasts. A cable is a wear item,
                    but it usually fails early because something else made it work harder:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Worn rollers and a door that drags",
                        "A seized or flat-spotted roller makes the door fight its own track on that side. The cable on that side then carries load it was not meant to carry, every single cycle. Replacing rollers is inexpensive; replacing the cable twice is not.",
                      ],
                      [
                        "An out-of-balance door",
                        "A door that will not hold itself at halfway is being helped or fought by the springs all the way through its travel, and one cable takes more of that load. Balance is checked as part of any honest repair, not as an upsell.",
                      ],
                      [
                        "Corrosion and dry cycling",
                        "Inland Fairfield summers dry out lubricant on the moving parts, and toward Vallejo and Benicia the air carries salt. Both shorten cable life — one through wear, the other through corrosion between the strands where you cannot see it.",
                      ],
                      [
                        "Impact damage or a door that has been forced",
                        "A bumper against the door, a door shoved past its travel, or a previous repair by someone who did not count the drum wraps all put a kink or a mis-wrap in a cable that will eventually fail at that point.",
                      ],
                      [
                        "A spring that has already failed",
                        "When a torsion or extension spring breaks, the cable on that side suddenly takes the whole door weight against nothing. In a lot of the calls we attend, the cable and the spring failed together — and the cable is the visible half of the story.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* 6 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    How We Handle a Cable Replacement
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A cable replacement is not a long job, but it is a sequence, and skipping steps is
                    how doors end up back on our list a few months later. This is the order we work
                    in:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Inspect both cables, the drums, the bottom brackets, the springs, the rollers and the track condition — before quoting, not after.",
                      "Take the tension off the spring system in a controlled way with the correct tooling, so nothing is left under load while we work.",
                      "Replace the failed cable with heavy-duty cable, and replace both when the other is of similar age and showing the same wear.",
                      "Check the rollers and tracks at the same time, because they are usually part of what caused the failure, and lubricate the full system while the door is open.",
                      "Re-tension the springs formally, then rebalance the door so it holds itself at the halfway point instead of drifting down or running up.",
                      "Run the door through several full cycles, check it lands level on both sides, then test the safety reverse and clear the work area before we pack up.",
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
                    We fit name-brand springs, openers and hardware rather than cheap imports that
                    fail inside a year, and the estimate is free. If a cable is sound and only a
                    roller is worn, we will say so — no shortcuts, and no selling you parts the door
                    does not need.
                  </p>
                </FadeUp>

                {/* 7 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    When a Cable Failure Is Really a Spring Problem
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    This is the judgement call that matters most on a cable job, and it is worth
                    knowing before a technician is standing in your garage.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    The springs carry the door's weight; the cables keep that lift level side to side.
                    So when a spring has broken or gone weak, the cable on that side has been doing a
                    job it was never designed for — and often it is the cable that finally lets go
                    first. Replacing only the cable in that situation fixes the visible part and
                    leaves the actual cause in place, which is why the door feels heavy or drops
                    unevenly a short time later.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    We replace torsion and extension springs with high-cycle springs rated for 15,000+
                    open/close cycles, balance the door afterwards and test the whole system twice.
                    Our{" "}
                    <Link
                      to="/garage-door-spring-replacement-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door spring replacement service in Fairfield
                    </Link>{" "}
                    explains what that visit involves. If your cable failed alongside a spring, we
                    will price both honestly and let you decide — but we will not replace a cable onto
                    a spring we already know is failing and call the job done.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    There is a related pattern worth reading if the door came down crooked rather than
                    cleanly: ours on{" "}
                    <Link
                      to="/blog/garage-door-off-track-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      what to do when a garage door comes off track
                    </Link>{" "}
                    covers why a door that lands unevenly damages tracks and panels on top of the
                    original fault.
                  </p>
                </FadeUp>

                {/* 8 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Keeping Cables From Failing
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    You cannot make a cable last forever, but you can stop it failing early, and most
                    of that is done before it starts fraying:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Book the annual tune-up",
                        "Our preventive maintenance visit covers inspection, lubrication, a balance check and safety sensor testing. Cables, drums and bottom brackets get looked at by someone who knows what early wear looks like — which is the whole point of a tune-up rather than a repair.",
                      ],
                      [
                        "Keep the tracks clean and the rollers free",
                        "Dirt and grit in the tracks accelerate roller wear, and worn rollers are one of the main reasons a cable ends up overloaded. Wipe the tracks out rather than greasing them.",
                      ],
                      [
                        "Listen to the door",
                        "A door that has started to grind or snag on one side is telling you something is dragging. That is the ten-dollar moment, months before the four-figure one.",
                      ],
                      [
                        "Fix a damaged door instead of running it",
                        "A door that took a knock and sits slightly out of line will keep loading one side harder than the other until something gives. Straightening it early is far cheaper than the cable and track work that follows.",
                      ],
                      [
                        "Do not force a door that is fighting back",
                        "If the opener strains, the door reverses, or you have to help it up, stop. Every cycle after that point is doing damage to the parts that are still intact.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Service area */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Cable and Roller Service Across Fairfield and the Bay Area
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Golden Coast Doors is a licensed and insured, family-owned garage door company
                    based in Fairfield, California, at 94533. Alongside{" "}
                    <Link
                      to="/services"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      cable and roller service
                    </Link>{" "}
                    we handle new door installation in steel, aluminum, wood and full-view glass,
                    off-track doors, broken panels and weather seal replacement, opener installation
                    and repair including programming remotes, keypads and smartphone connectivity,
                    torsion and extension spring replacement, and annual preventive maintenance.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    We serve Fairfield and the surrounding Bay Area — Vacaville, Napa, Vallejo,
                    Benicia, Sonoma, Sacramento and the wider region. Emergency calls are prioritised
                    and we aim to fix the same day, which is why a door sitting unusable with a
                    snapped cable is worth calling about rather than sitting on.
                  </p>
                </FadeUp>

                {/* FAQ */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    A Few Questions We Get Asked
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
                      Cable snapped? Get it looked at properly.
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Call or message Golden Coast Doors with the door type, where the door stopped
                      and what you can see. We will tell you straight what it needs, give you a free
                      estimate, and get the door balanced and tested before we leave. Serving
                      Fairfield, Vacaville, Napa, Vallejo, Benicia, Sonoma, Sacramento and the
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
                      <h3 className="font-display text-lg">Door stuck right now?</h3>
                      <p className="text-crest-deep/80 text-sm mt-2 leading-relaxed">
                        Call or text us and describe what you can see. We will tell you how to keep
                        the area safe until a technician gets there.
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