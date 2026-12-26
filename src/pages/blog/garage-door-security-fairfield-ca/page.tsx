import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post = blogPosts[13];

const linkClass =
  "text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime";

const weakPoints = [
  {
    icon: "ri-door-open-line",
    title: "The emergency release cord",
    body: "On most doors the release hangs inside the garage, a few feet off the ground, with a handle on the end. If someone can reach it — through an open window, a gap in the door, or from a car left in the driveway with a garage remote in it — they can disengage the opener and lift the door by hand. It is the single most common way a closed garage door gets opened without a key.",
  },
  {
    icon: "ri-drag-move-2-line",
    title: "A gap at the bottom or sides",
    body: "A weather seal that has hardened, torn, or never touched the floor leaves a visible strip of daylight. That gap is how the condition of the inside of a garage gets read from the street, and on older doors it is also wide enough for a hook or a wire to reach the release.",
  },
  {
    icon: "ri-home-4-line",
    title: "The service door — or the lack of one",
    body: "A side door into the garage is often older than the main door, fitted with a builder-grade lock, and sometimes not solid core. A garage with no service door but with a window is the same problem in a different shape. Most people remember to lock the front door and never think about this one.",
  },
  {
    icon: "ri-remote-control-line",
    title: "An old opener with a fixed code",
    body: "Older openers transmit the same code every time the button is pressed. Rolling-code openers change the code with each use, which is why a modern remote cannot be cloned by a device that simply records a signal. If the wall unit in your garage is original to a 1990s house, that is worth checking.",
  },
];

const auditSteps = [
  "Stand in the driveway with the door closed and look for daylight. Any strip of light along the bottom or the sides is a seal that is no longer doing its job.",
  "Press the wall button and stand still while the door moves. Listen for the door getting louder, watch for one side lagging, and check whether the door stops and reverses when you wave a foot through the safety beam.",
  "Look up at the opener. Note the brand and whether there is a learn button and a Wi-Fi symbol. Those two details tell you if it is rolling code and whether it can be connected to a phone.",
  "Find the emergency release handle inside. Is it within reach of the door, a window, or anything parked beside it?",
  "Open the service door and check the strike plate and hinges, not just the knob. A door with a loose strike plate opens with a shoulder whether or not the lock works.",
  "Check the wall between the garage and the house. Any hollow-core door, any gap around the frame, and any pet door is a way in that has nothing to do with the garage door itself.",
  "Count your remotes. If the number in the house does not match the number you can account for — previous owner, contractor, a car sold with one in the glovebox — that is the fastest thing to fix.",
];

const repairSecurity = [
  [
    "A frayed or slack cable",
    "The cables keep the door level on both sides. A slack cable on a closed door can mean one side is no longer being held, and a door that drops unevenly can leave a gap the seal cannot close — which is a security problem dressed up as a repair.",
  ],
  [
    "A bent track",
    "A track that has been knocked out of line changes how the door sits against the frame. Doors that have been forced or bumped often show it here first, and the door never seals properly again until the track is trued or replaced.",
  ],
  [
    "Worn rollers",
    "Rollers that have flat-spotted let the door sit slightly crooked in the opening. That is a fraction of an inch at the bottom edge, and it is exactly the kind of gap a weather seal is supposed to prevent.",
  ],
  [
    "A failing spring",
    "A tired spring can leave the door not closing fully under its own weight, or closing hard and bouncing back off the safety reverse. Either way you end up with a door that looks shut and is not seated.",
  ],
];

const faqs = [
  {
    q: "Can someone open my garage door from the outside by hand?",
    a: "Only if they can reach the emergency release. The door itself is heavy and locked to the opener, so the realistic risk is a release cord that is reachable through a gap, a window, or an unlocked service door. Shortening or securing that cord is the fix.",
  },
  {
    q: "Should I remove the emergency release to make the door more secure?",
    a: "No. It exists so someone can get out of the garage if the opener fails or the power is out, and removing it creates a real safety problem. Keep it working and keep it out of reach from outside — that gives you both.",
  },
  {
    q: "Is it worth replacing an opener just for security?",
    a: "If the opener is old enough to use a fixed code, yes — that is a genuine weakness and modern openers with rolling code and Wi-Fi close it. If your opener is already rolling code, replacing it for security alone is usually money spent on something that was not the weak point.",
  },
];

export default function GarageDoorSecurityPost() {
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
                <span className="text-white whitespace-nowrap">Garage Door Security</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Homeowner Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Garage Door Security in Fairfield, CA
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
                  November 4, 2026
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
                    alt="Closed white garage door on a Fairfield, CA home, seen from the driveway"
                    title="Garage door security — Golden Coast Doors Fairfield CA"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      <strong>
                        Most garage break-ins do not defeat the door itself.
                      </strong>{" "}
                      They use the emergency release cord hanging inside, a gap in a weather seal
                      that has stopped touching the floor, a service door or the wall between the
                      garage and the house, or an older opener that sends the same code every
                      time. A ten-minute audit from the driveway, plus a handful of targeted
                      fixes, closes almost all of it — and costs far less than the things that get
                      sold as security upgrades.
                    </p>
                  </div>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    The Four Points That Actually Get Used
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    When we're called out to look at a door after a break-in attempt, or just to
                    make a door harder to get through, it's nearly always one of these four. None
                    of them involve cutting a hole in a steel door, which is why the door panel is
                    rarely the problem.
                  </p>
                  <div className="mt-5 space-y-5">
                    {weakPoints.map((w) => (
                      <div key={w.title} className="bg-white border border-black/5 rounded-lg p-5">
                        <div className="flex items-center gap-3">
                          <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime shrink-0">
                            <i className={w.icon}></i>
                          </span>
                          <h3 className="font-display text-lg md:text-xl text-crest-deep">
                            {w.title}
                          </h3>
                        </div>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-3">{w.body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    The Emergency Release: Safety Device and Security Hole
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    The release is not a design flaw — it's required. If the opener fails, or the
                    power goes out while someone is in the garage, that cord is how they get the
                    door open by hand. Removing it, zip-tying it permanently, or disconnecting the
                    trolley solves a security problem by creating a safety one, and we won't do it.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    What actually works is keeping it reachable from inside and unreachable from
                    outside. Three practical moves:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      [
                        "Shorten the cord so the handle sits above the reach of a hook",
                        "The usual gap at the top of a door or through a window is a few inches. If the handle hangs low, a bent wire can catch it. Shortening it to just above the top of the door keeps it usable by an adult standing in the garage and out of reach through an opening.",
                      ],
                      [
                        "Close the gap that gives access",
                        "A release is only exposed if something else is already open — a torn bottom seal, a side seal that has pulled away, a window with no latch. Fixing the seal is the security repair; the cord is just what got reached.",
                      ],
                      [
                        "Check what is parked near the door",
                        "A car with a garage remote in the console, sitting in the driveway, is the easiest version of this. So is a door left on the manual release after a power cut and never re-engaged — the opener is disconnected and the door is simply unlocked.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What a Proper Weather Seal Looks Like
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A weather seal is doing two jobs, and most people only think about the first
                    one. It keeps rain, dust and wind out — and it closes the only gap on a closed
                    garage door. A seal that has gone hard, cracked, or pulled out of its retainer
                    is the difference between a door that sits tight and one that shows a strip of
                    daylight across the floor.
                  </p>
                  <div className="mt-4 bg-white border-l-4 border-crest-lime rounded-lg p-5">
                    <p className="text-crest-deep/80 text-sm leading-relaxed">
                      What to look for on a door that's fitted properly:
                    </p>
                    <ul className="mt-3 space-y-2">
                      {[
                        "The rubber or vinyl flap touches the floor along its whole width — not just at the centre where the concrete crowns.",
                        "The bottom threshold or retainer is straight and fixed to the door, not held by a couple of screws with the rest hanging.",
                        "The side and top seals sit against the frame with no visible line of light, and the flap hasn't been folded back by the door rubbing on it.",
                        "Nothing has been added as a stopgap — a towel, a foam strip, or a length of hose wedged under the door is a sign the seal has been failing for a while.",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-crest-deep/70 leading-relaxed"
                        >
                          <i className="ri-check-line text-crest-lime mt-0.5 shrink-0"></i>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    Weather seal replacement is part of the{" "}
                    <Link to="/services" className={linkClass}>
                      garage door repair work we do
                    </Link>
                    , and it's one of the cheaper things on this list. It's also the one most
                    often skipped, because a draft is easier to live with than a broken spring.
                  </p>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Rolling-Code and Smart Openers: What They Add
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    This is where most of the marketing lives, so it's worth being precise about
                    what each feature changes.
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      [
                        "Rolling code — a real improvement",
                        "A rolling-code opener sends a different code for each press, so a device that records one signal and replays it doesn't work. If your opener predates rolling code, this is the upgrade with the clearest security payoff, and it comes with the opener rather than as an add-on.",
                      ],
                      [
                        "Wi-Fi and phone control — genuinely useful, mostly for awareness",
                        "Being able to see whether the door is open, get an alert when it opens, and close it from your phone is real value — especially for the door someone forgot. It doesn't make the door harder to force. Think of it as a notification system, not a lock.",
                      ],
                      [
                        "Keypads and remote programming — worth doing properly",
                        "A keypad is only as good as its code, and a remote is only as good as where it lives. When we install or program openers we set the keypad code with the homeowner and walk through deleting a lost remote, because an unaccounted-for remote is a much simpler problem than a defeated lock.",
                      ],
                      [
                        "Battery backup — not a security feature, but not irrelevant",
                        "It keeps the door working in an outage, which means nobody is leaving the door on manual release and forgetting to re-engage it. That habit is one of the more common ways a door ends up unlocked.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    If you're weighing a replacement, our guide to{" "}
                    <Link
                      to="/blog/garage-door-opener-installation-fairfield-ca"
                      className={linkClass}
                    >
                      opener installation and upgrades in Fairfield
                    </Link>{" "}
                    goes through chain, belt, jackshaft and smart openers side by side.
                  </p>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    The Service Door and the Wall Between Garage and House
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    An expensive garage door bolted to a wall with a tired side door next to it is
                    a locked window with an open frame. The service door is usually the original
                    one, often hollow-core, frequently with a strike plate held by two short
                    screws into soft wood. That's the door that gets opened with a shoulder, and
                    it doesn't matter what the main door cost.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    The wall between the garage and the house has the same issue in a different
                    form. A hollow-core door from the garage into a hallway, a gap around the
                    frame, or a pet flap is a way into the house that bypasses the front door
                    entirely. None of it is garage door work — but it's what we point out when
                    we're standing in a garage doing a tune-up, because it's the part of the
                    building most people have never looked at.
                  </p>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Your Ten-Minute Audit
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Do this in order, from the driveway inward. It needs no tools.
                  </p>
                  <div className="mt-5 space-y-4">
                    {auditSteps.map((step, i) => (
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
                    Anything you find in steps one to three is garage door work and we can handle
                    it in one visit. Anything in steps five to seven is a locksmith or a
                    carpenter, and it's worth doing — a door is only as secure as the weakest
                    opening in the same wall.
                  </p>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Which Upgrades Are Worth Paying For
                  </h2>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="bg-white border border-black/5 rounded-lg p-5">
                      <h3 className="font-display text-lg text-crest-deep inline-flex items-center gap-2">
                        <i className="ri-check-double-line text-crest-lime"></i>
                        Worth it
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {[
                          "A weather seal and bottom threshold that actually touch the floor.",
                          "A rolling-code opener if yours is old enough to be fixed-code.",
                          "Properly seating a loose strike plate on the service door.",
                          "Getting the balance and rollers right so the door closes square.",
                          "Shortening the release cord so it isn't reachable from outside.",
                        ].map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-crest-deep/70 leading-relaxed"
                          >
                            <i className="ri-check-line text-crest-lime mt-0.5 shrink-0"></i>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-white border border-black/5 rounded-lg p-5">
                      <h3 className="font-display text-lg text-crest-deep inline-flex items-center gap-2">
                        <i className="ri-close-line text-crest-deep/40"></i>
                        Usually padding
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {[
                          "A replacement door sold to you as a security fix when the seal and release are the actual problem.",
                          "A second lock on a door that already seals properly.",
                          "A smart opener sold on the premise that it stops someone getting in.",
                          "Disabling the safety reverse or the emergency release in the name of security.",
                          "Replacing working hardware because it looks old rather than because it's worn.",
                        ].map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-crest-deep/70 leading-relaxed"
                          >
                            <i className="ri-subtract-line text-crest-deep/40 mt-0.5 shrink-0"></i>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    Our position is simple: we don't sell what a door doesn't need. If a seal and
                    a cord adjustment solve it, that's what we'll tell you — even when a new door
                    would be the bigger invoice.
                  </p>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    When a Repair Problem Is Also a Security Problem
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    These four come up on repair calls constantly, and each one is quietly
                    leaving the door not quite closed:
                  </p>
                  <div className="mt-5 space-y-4">
                    {repairSecurity.map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    A door that has been hit hard enough to bend something is the same story from
                    the other direction — that's covered in{" "}
                    <Link to="/blog/garage-door-off-track-fairfield-ca" className={linkClass}>
                      what to do when a garage door comes off track
                    </Link>
                    .
                  </p>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    If the Door Has Been Forced, or a Remote Has Gone Missing
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A forced door and a lost remote need different responses, and both are worth
                    acting on the same day.
                  </p>
                  <div className="mt-4 bg-white border-l-4 border-crest-lime rounded-lg p-5">
                    <ul className="space-y-3">
                      {[
                        "Don't run the door to \"test\" it after it's been forced. A door that has been pushed in can have a popped roller or a bent track, and running the opener drives it further out — which is how a bent panel becomes three.",
                        "Look at what moved: the track at the top of the opening, the rollers, the hinges at the panel stiles. A photo of those three tells us most of what we need before we arrive.",
                        "For a missing remote, delete it from the opener rather than waiting to find it. Every opener has a way to clear the memory and re-add the remotes you still have — that's part of the programming we do on installation.",
                        "If the service door or the house door was also involved, deal with that first and separately. The garage door is the part we can put right; the entry into the house needs a locksmith.",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-crest-deep/70 leading-relaxed"
                        >
                          <i className="ri-arrow-right-s-line text-crest-lime mt-0.5 shrink-0"></i>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    We prioritise emergency calls and aim to get a damaged door secured the same
                    day. That's been true of the repair work we do across Fairfield, Vacaville,
                    Napa, Vallejo, Benicia, Sonoma, Sacramento and the wider Bay Area — from
                    broken springs and spring conversions to off-track doors and new LiftMaster
                    openers.
                  </p>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Common Questions
                  </h2>
                  <div className="mt-5 space-y-4">
                    {faqs.map((f) => (
                      <div key={f.q} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{f.q}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{f.a}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* CTA */}
                <FadeUp>
                  <div className="mt-12 bg-crest-deep rounded-xl p-8 md:p-10">
                    <h2 className="font-display text-2xl md:text-3xl text-white">
                      Want a second opinion on your door?
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      We're a licensed, insured, family-owned garage door company in Fairfield. If
                      you're not sure whether a gap, a noise, or an old opener is worth acting on,
                      tell us what you're seeing — estimates are free and we'll give you a straight
                      answer on what does and doesn't need doing.
                    </p>
                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                      <a
                        href="tel:7074190434"
                        className="inline-flex items-center justify-center gap-2 bg-crest-lime text-crest-deep px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-limeSoft transition-colors"
                      >
                        <i className="ri-phone-fill"></i>
                        (707) 419-0434
                      </a>
                      <Link
                        to="/contact"
                        className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-white/10 transition-colors"
                      >
                        Request a Free Estimate
                        <i className="ri-arrow-right-up-line"></i>
                      </Link>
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
                      <h3 className="font-display text-lg">Gap at the bottom?</h3>
                      <p className="text-crest-deep/80 text-sm mt-2 leading-relaxed">
                        If you can see daylight under the door, the seal has stopped sealing.
                        Send us a photo and we'll tell you whether it's a seal, a balance problem,
                        or a track that's out of line.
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