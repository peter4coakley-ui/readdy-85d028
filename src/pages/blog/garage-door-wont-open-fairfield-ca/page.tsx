import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post =
  blogPosts.find((p) => p.slug === "/blog/garage-door-wont-open-fairfield-ca") ||
  blogPosts[blogPosts.length - 1];

const faqs = [
  {
    q: "Can I open the door by hand using the red release cord?",
    a: "Yes, but only if the springs are still intact. Pulling the cord disconnects the opener trolley so you can lift the door manually. If the door feels extremely heavy, or it will not stay up when you let go, stop and put it back down — that usually means a spring or cable has failed, and a door in that state can come down on its own. Never use the manual release as a workaround for a broken spring.",
  },
  {
    q: "The opener hums but the door doesn't move. Does that mean the opener is dead?",
    a: "Not necessarily. A hum with no movement can be a broken spring, a snapped cable, a door binding in the track, a stripped drive gear, or a failed drive coupler. Which one it is changes the repair completely, which is why the diagnosis matters more than the part.",
  },
  {
    q: "Will lubricating the door fix a door that won't open?",
    a: "It helps a door that is binding, squealing or dragging, and it is worth doing twice a year as maintenance. It will not fix a broken spring, a snapped cable, a dead opener or a misadjusted travel limit. If the door will not move at all, lubrication is not the answer.",
  },
  {
    q: "How much does it cost to fix a garage door that won't open?",
    a: "It depends entirely on the cause — a wall control left in lock mode is a two-minute fix, while a spring replacement or an opener replacement is a real repair. Our garage door repair cost guide breaks down typical Fairfield pricing by job type so you know roughly what to expect before we arrive.",
  },
];

export default function GarageDoorWontOpenPost() {
  return (
    <div className="bg-crest-cream">
      <JsonLd
        data={buildBlogPostSchema({
          slug: post.slug,
          headline: "Garage Door Won't Open? Common Causes and What to Do First",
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
                <span className="text-white whitespace-nowrap">Door Won't Open</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Repair Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Garage Door Won't Open? Common Causes and What to Do First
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
                  November 11, 2026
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
                    alt="Garage door stuck at the top of its track after failing to open"
                    title="Garage Door Won't Open Fairfield CA — Golden Coast Doors"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      Start with how the door failed, because that tells you what kind of problem
                      you are dealing with. If the opener runs — you hear the motor, see the light
                      come on — but the door barely moves, suspect a broken spring, a snapped
                      cable or a door binding in the track. If the opener makes no sound at all,
                      or only a click, think power, the wall control's lock mode, a dead remote or
                      keypad, or a tripped safety sensor. If the door starts up and then stops or
                      reverses, think travel limits, an obstruction or the track. The first rule
                      is simple: never force a door you suspect has a broken spring.
                    </p>
                  </div>
                </FadeUp>

                {/* Section 1 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Start Here: Three Quick Checks That Tell You What Kind of Problem You Have
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Before you touch anything, answer these three questions. They take about a
                    minute and they separate the calls we can talk a homeowner through from the
                    ones that need a technician on site.
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "1. Does the opener run but the door stay put?",
                        "Listen near the opener unit. Motor noise, a hum, or the light coming on all mean the opener is trying to work. If the door does not move with it, the problem is almost always mechanical — spring, cable, or the door binding — not the opener itself.",
                      ],
                      [
                        "2. Is there no sound at all, or just a single click?",
                        "No sound points to power or a command that never got through: a tripped breaker, an unplugged unit, a wall control in lock mode, a dead remote battery. A single click usually means the opener is receiving the signal but cannot start — often a lock mode or a safety circuit issue.",
                      ],
                      [
                        "3. Does the door move a little, then stop or reverse?",
                        "Movement followed by a stall or reversal is a travel-limit, obstruction, or track problem. Something is physically stopping the door or telling the opener it has hit something.",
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
                      <strong className="text-crest-deep">The one rule that matters most:</strong>{" "}
                      if you think a spring has broken, do not force the door, and do not keep
                      pressing the button. The springs carry the weight of the door. With one
                      broken, the opener is trying to lift a door it was never designed to lift,
                      and a door in that condition can come down hard. That is a call-us situation,
                      not a try-it-yourself situation.
                    </p>
                  </div>
                </FadeUp>

                {/* Section 2 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    The Opener Runs, but the Door Barely Moves — or Doesn't Move at All
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    This is the most common version of a door that won't open, and it is also the
                    one where homeowners most often make things worse by continuing to press the
                    button. Three things cause it:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "A broken torsion or extension spring",
                        "A torsion spring sits on the shaft above the door; extension springs run along the sides. When one lets go, you often hear a loud bang from the garage. Afterwards the door feels enormously heavy, and on a torsion setup you may see a visible gap in the coil. The opener can lift a few inches before stalling.",
                      ],
                      [
                        "A snapped or frayed lift cable",
                        "The cables run from the bottom corners of the door up to the drums. If one snaps or jumps its drum, the door hangs crooked and jams in the track. Frayed cables are worth fixing before they snap — a cable under tension that fails is dangerous.",
                      ],
                      [
                        "The door binding in the track",
                        "Worn rollers, a bent section of track, or hinges that have dried out can make the door drag rather than roll. The opener strains, the door moves unevenly, then stops. This one often develops slowly, which is why it tends to show up as a door that used to work fine and now does not.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    All three involve stored tension or a door that is no longer balanced. Forcing
                    the door, pulling the manual release and letting it drop, or repeatedly running
                    the opener all risk bending panels, twisting the tracks, or burning out the
                    opener's drive — turning a repair into a replacement. Our guide to{" "}
                    <Link
                      to="/blog/garage-door-spring-replacement-fairfield"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      spring replacement and its warning signs
                    </Link>{" "}
                    covers what a failing spring looks and sounds like in more detail.
                  </p>
                </FadeUp>

                {/* Section 3 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    The Opener Makes No Sound, or Only Clicks
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    If the unit is silent, the door hardware is probably fine and the problem is
                    upstream. Work through these in order — they are the ones we clear on the phone
                    most often:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Power and the breaker",
                        "Check whether the opener's light comes on at all. Look for a tripped breaker, and if the opener is plugged into a GFCI outlet in the ceiling, check whether that outlet has tripped. A power interruption is also the reason a door sometimes stops responding after a storm.",
                      ],
                      [
                        "The wall control's lock or vacation mode",
                        "Most wall consoles have a lock function that deliberately ignores every remote and keypad — usually held for a few seconds to engage, and it stays engaged until someone turns it off. It is the single most common cause of a door that suddenly stops responding to remotes while the wall button still works.",
                      ],
                      [
                        "A dead remote or keypad battery",
                        "If the wall button opens the door but the remote does not, the remote is the problem — battery first, then reprogramming. If the keypad on the outside stopped working too, its battery is the usual suspect.",
                      ],
                      [
                        "A tripped or misaligned safety sensor",
                        "The photo-eye sensors near the floor mostly control closing, but a blocked or misaligned sensor can also stop some units from responding the way you expect. Check that both lenses are clean and their indicator lights are steady rather than blinking.",
                      ],
                      [
                        "A manual slide lock still engaged",
                        "Older doors sometimes have a slide-bolt lock on the inside. If someone engaged it, the opener pulls against a locked door and stops almost immediately. It is an easy thing to miss and an easy thing to fix.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    If power is present, lock mode is off, the batteries are fresh and the sensors
                    are steady, then the fault is inside the opener — a failed logic board, a
                    stripped gear, or a bad drive coupler. That is a repair or a replacement, and
                    it is worth knowing which before you spend money. Our{" "}
                    <Link
                      to="/blog/garage-door-opener-installation-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      opener installation and repair guide
                    </Link>{" "}
                    covers how we decide between the two.
                  </p>
                </FadeUp>

                {/* Section 4 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    The Door Opens a Little, Then Reverses or Stops
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Partial movement is a different animal. The opener is working and the springs
                    are working — something is interrupting the travel:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Travel limits set too low — the up-limit tells the opener how far to raise the door. If it has drifted, the door stops a few inches up and thinks it has finished.",
                      "An obstruction at a specific height — a hanging bike hook, a storage rack, or something leaning against the track. The door stops at the same point every time, which is the clue.",
                      "Sensor alignment or a reflection — a sensor knocked slightly out of line, or low sun hitting a lens, can make the door behave unpredictably.",
                      "A roller that has come out of the track or a bent track section — the door will raise to the damaged spot and then bind. Look along both tracks at the height where it stops.",
                      "A door that is out of balance — if the springs no longer carry the door's weight, the opener labours, slows and gives up partway through the lift.",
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
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    A useful test: watch the door from the side while it lifts. If it rises unevenly
                    or one corner lags, it is a balance or track issue. If it rises perfectly level
                    and then simply stops, it is usually a limit setting.
                  </p>
                </FadeUp>

                {/* Section 5 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What You Can Safely Try Yourself — and What Needs a Technician
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    There is a clear line here, and it is not about confidence. It is about stored
                    energy: springs and cables are under enough tension to injure someone
                    seriously, and they need the right tools and the right technique.
                  </p>
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="bg-white border border-black/5 rounded-lg p-5">
                      <h3 className="font-display text-lg text-crest-deep">Safe for you to check</h3>
                      <ul className="mt-3 space-y-2">
                        {[
                          "Breaker, GFCI outlet and whether the opener has power",
                          "Wall control lock / vacation mode",
                          "Remote and keypad batteries, then reprogramming",
                          "Clearing obstructions from the tracks and the door's path",
                          "Wiping the sensor lenses and checking for steady indicator lights",
                          "Confirming a manual slide lock is disengaged",
                          "Watching and listening to the door to describe the fault accurately",
                        ].map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-crest-deep/75 leading-relaxed">
                            <i className="ri-checkbox-circle-line text-crest-lime mt-0.5"></i>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-crest-deep rounded-lg p-5">
                      <h3 className="font-display text-lg text-white">Needs a technician</h3>
                      <ul className="mt-3 space-y-2">
                        {[
                          "Torsion or extension spring work of any kind",
                          "Cable replacement or re-seating a cable on its drum",
                          "Realigning or replacing track",
                          "Adjusting travel limits and force settings",
                          "Diagnosing or replacing the opener's gear, coupler or board",
                          "Any door that is hanging crooked or off its track",
                        ].map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-white/70 leading-relaxed">
                            <i className="ri-close-circle-line text-crest-lime mt-0.5"></i>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    One more thing worth knowing: a broken spring and a failed opener can feel
                    identical from the driveway. If you are not sure which you have, do not buy a
                    new opener before someone looks at the door — we have seen homeowners replace a
                    perfectly good opener to solve what was actually a spring. We use name-brand
                    springs, openers and hardware rather than cheap imports, and we would rather
                    tell you the honest cause than sell you the bigger job.
                  </p>
                </FadeUp>

                {/* Section 6 */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    When to Call for Same-Day Service, and What to Tell Us
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Call us the same day if the door is stuck open and the house is unsecured, if a
                    car is trapped inside, if the door is hanging crooked or partway up, if you
                    heard a bang and the door is now heavy, or if a cable is visibly frayed or
                    hanging. Those are the situations we prioritise for emergency calls, and we
                    aim to get out and fix the issue the same day.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A short, specific description saves a second visit, because it tells us which
                    parts to load. Have these ready when you call:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "The door: single or double car, and the material — steel, aluminum, wood, or full-view glass.",
                      "The opener: the brand if you can see it on the unit, and whether it is chain drive, belt drive or a wall-mounted jackshaft.",
                      "What it actually does: no sound, a click, a hum, moves an inch then stops, or goes up crooked.",
                      "Any noises: a bang, a pop, grinding, or squealing — and roughly where it came from.",
                      "Whether the opener light comes on, and whether the wall button behaves differently from the remote.",
                      "Anything that changed recently: a power outage, a storm, an impact, new paint or a lock someone engaged.",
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
                    If your door closes but refuses to open reliably, or the reverse — closes on its
                    own or reverses at the floor — our companion guide on a{" "}
                    <Link
                      to="/blog/garage-door-wont-close-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door that won't close
                    </Link>{" "}
                    walks through the sensor and limit checks in order.
                  </p>
                </FadeUp>

                {/* Service area */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Garage Door Repair in Fairfield and Across the Bay Area
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Golden Coast Doors is a licensed and insured, family-owned garage door company.
                    We serve Fairfield and the surrounding Bay Area — Vacaville, Napa, Vallejo,
                    Benicia, Sonoma, Sacramento and the wider region — with{" "}
                    <Link
                      to="/services"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door repair
                    </Link>
                    , new door installation in steel, aluminum, wood and full-view glass, opener
                    installation and repair, torsion and extension spring replacement with
                    high-cycle springs, cable and roller service, and annual preventive maintenance.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Our process is the same on a repair as it is on an install: a free estimate up
                    front, a clear explanation of what actually failed, the work done properly, and
                    a final walkthrough where we test every function and talk you through it before
                    we leave. If you would rather understand the cost before you commit, our{" "}
                    <Link
                      to="/blog/garage-door-repair-cost-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door repair cost guide
                    </Link>{" "}
                    breaks down typical pricing by job type.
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
                      Door won't open? Let's get it diagnosed.
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Call or message Golden Coast Doors for a straight answer and a free estimate.
                      We serve Fairfield, Vacaville, Napa, Vallejo, Benicia, Sonoma, Sacramento and
                      the surrounding Bay Area, and we prioritise emergency calls for same-day
                      repair.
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