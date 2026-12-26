import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post = blogPosts[12];

const linkClass =
  "text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime";

const causes = [
  {
    icon: "ri-flashlight-line",
    title: "A broken spring or a snapped cable",
    body: "This is the one we see most. The springs carry the weight of the door, and the cables keep it level on both sides. When a spring lets go or a cable snaps, one side of the door suddenly has nothing holding it. The opener keeps pushing, the door twists in the tracks and pops out. If you heard a loud bang from the garage before this happened, a spring is almost certainly involved.",
  },
  {
    icon: "ri-car-line",
    title: "An impact — usually a vehicle backing into the door",
    body: "A bumper tapping the door on the way out is enough. The panels bend inward, the gap between the door and the track closes, and the rollers shear out of the opening. Even a slow hit at an angle can do it, because the door is only designed to travel straight up and down.",
  },
  {
    icon: "ri-circle-line",
    title: "Worn rollers",
    body: "Rollers have a lifespan. When the bearings wear out they stop turning and start dragging, or the stem bends and the roller rides crooked in the track. A dragging roller grabs the track instead of rolling through it, which is exactly how a door walks itself out of the channel over time.",
  },
  {
    icon: "ri-layout-row-line",
    title: "A bent or misaligned track",
    body: "Tracks take hits — from a ladder, a bike, a stray basketball, or a car pulling in too far. Once the vertical or horizontal track is out of alignment, the door is being asked to follow a curve it can't follow, and it leaves the track at that point.",
  },
  {
    icon: "ri-tools-line",
    title: "Loose hardware",
    body: "Hinges, brackets and track bolts loosen over years of vibration. A hinge that has backed out a quarter inch changes the geometry of the door just enough for a roller to slip free. This is one of the things a routine tune-up catches before it becomes an off-track call.",
  },
  {
    icon: "ri-arrow-up-down-line",
    title: "The door being operated with something under it",
    body: "A trash can, a ladder, a bike, a snow shovel handle. The door comes down, hits the object, and the opener keeps driving because it's set to travel a fixed distance. The result is a twisted door or a popped roller — and the safety reverse can't save it if the obstruction is off to one side.",
  },
];

const proSteps = [
  "Inspect the springs and cables first. Before anything gets straightened, we confirm whether a spring is broken or a cable is slack. If the door is not being held by both sides, putting it back in the track is pointless — it will just come out again.",
  "Check every roller and hinge. We look for flat-spotted rollers, bent stems, and hinges that have pulled loose. The ones that caused the problem get replaced, not just pushed back in.",
  "Realign or replace the track. A minor bend can sometimes be worked back to true. A kinked or crushed section gets replaced, because a track that has been bent and straightened once rarely stays straight.",
  "Rebalance the door. This is the step people skip. An off-track door is usually also an out-of-balance door, and if the balance is wrong the door will lean on the tracks and do it all again.",
  "Test the opener and safety sensors. We confirm the travel limits, the force settings, and that the safety reverse actually stops the door — because the opener was pulling against a jammed door and may have been knocked out of adjustment.",
];

export default function GarageDoorOffTrackPost() {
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
                <span className="text-white whitespace-nowrap">Garage Door Off Track</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Repair Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Garage Door Off Track in Fairfield, CA: What to Do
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
                  October 27, 2026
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
                    alt="Garage door hanging off its track with a bent vertical track and worn rollers before repair in Fairfield, CA"
                    title="Garage door off track repair — Golden Coast Doors Fairfield CA"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      <strong>Stop operating the door. Don't force it, and call a garage door
                      professional.</strong> A door that has left its track is still being held
                      up by spring tension, and it can drop or twist the tracks further while
                      you're working around it. That's the whole problem in one sentence: a
                      fifteen-minute reset can turn into new track, new rollers, and possibly new
                      panels just because the opener got used one more time. Unplug the opener or
                      pull the release so nobody hits the button by accident.
                    </p>
                  </div>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What Actually Causes a Door to Come Off Track
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Six things account for nearly every off-track door we get called out to in
                    Fairfield and the surrounding cities. Knowing which one you're looking at
                    tells you how big the job is likely to be.
                  </p>
                  <div className="mt-5 space-y-5">
                    {causes.map((c) => (
                      <div key={c.title} className="bg-white border border-black/5 rounded-lg p-5">
                        <div className="flex items-center gap-3">
                          <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime shrink-0">
                            <i className={c.icon}></i>
                          </span>
                          <h3 className="font-display text-lg md:text-xl text-crest-deep">
                            {c.title}
                          </h3>
                        </div>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-3">{c.body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    If any of these started with a bang rather than a bump, treat it as a spring
                    problem and read our{" "}
                    <Link to="/blog/garage-door-spring-replacement" className={linkClass}>
                      garage door spring replacement guide
                    </Link>{" "}
                    before you touch anything.
                  </p>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What to Do While You Wait for the Technician
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    The first few minutes matter more than people expect. Here's the order we'd
                    want a homeowner to do things in:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Get the door to stay put. If it's partly open, leave it where it is. Don't try to lower it to the ground — a door with one side unsupported can come down hard.",
                      "Take the opener out of the equation. Unplug the motor or pull the emergency release cord so nobody in the house can raise it by reflex.",
                      "Clear the area. Move the car, the bikes, and anything under the door. Keep kids and pets out of the garage until the door is sorted.",
                      "Look, don't touch. Note where the door has left the track, whether either side looks lower than the other, and whether you can see a gap in a spring. A photo helps us quote it over the phone.",
                      "Call with those details. Tell us the door's approximate width, whether it's one or two cars, and what it looks like now. It helps us arrive with the right rollers and track on the truck.",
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
                    We prioritise emergency calls and aim to have the door working the same day,
                    which is the main reason we want the details up front.
                  </p>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What Not to Do
                  </h2>
                  <div className="mt-4 bg-white border-l-4 border-crest-lime rounded-lg p-5">
                    <p className="text-crest-deep/80 text-sm leading-relaxed">
                      Every one of these makes the repair bigger, and two of them can hurt you.
                    </p>
                    <ul className="mt-3 space-y-2">
                      {[
                        "Don't keep running the opener to \"see if it fixes itself.\" It won't — the motor is pushing a door that can't travel, which is how panels get bent and the opener gets damaged.",
                        "Don't try to bend the track back by hand. You'd be putting your hands and body weight near a door that's held by springs and may drop.",
                        "Don't stand or walk under a hanging door. Ever. A door that's off one side is only being held by whatever is left.",
                        "Don't attempt any spring or cable work yourself. That's the one part of a garage door that genuinely can injure or kill — it's why we don't recommend it to anyone, and why we use proper winding bars and name-brand hardware.",
                        "Don't try to lever the door back in with a pry bar or a block of wood. It usually pops a roller or cracks a panel, and it doesn't fix the reason it left the track.",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-crest-deep/70 leading-relaxed"
                        >
                          <i className="ri-close-line text-crest-deep/40 mt-0.5 shrink-0"></i>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    How a Pro Gets It Back on Track
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    There's no trick to it — it's a sequence, and skipping steps is why doors come
                    back off the track a week later. This is the order we work in:
                  </p>
                  <div className="mt-5 space-y-4">
                    {proSteps.map((step, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-4 bg-white border border-black/5 rounded-lg p-5"
                      >
                        <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crest-deep text-crest-lime text-sm font-semibold">
                          {i + 1}
                        </span>
                        <p className="text-crest-deep/75 text-sm leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    We use name-brand springs, rollers and hardware rather than cheap imports,
                    because a track that keeps getting bent is usually a hardware problem wearing
                    out faster than it should. You can see everything we cover on the{" "}
                    <Link to="/services" className={linkClass}>
                      garage door repair services
                    </Link>{" "}
                    page.
                  </p>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Repair or Replace? The Honest Call
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Most off-track doors are a repair. Rollers, a section of track, and a rebalance
                    put the door back in service, and that's the outcome we aim for. Replacement
                    starts to make more sense in a few specific situations:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      [
                        "The panels are bent at the stiles",
                        "A dent in the face of a panel is cosmetic. A panel that's twisted where the hinge attaches is structural, and a bent section changes how the door sits in the track. One panel can often be swapped — a door that's bent in several places usually can't be saved.",
                      ],
                      [
                        "This is the second or third time",
                        "If a door has come off the track repeatedly, the underlying problem was never fixed: worn hardware, a tired spring, or track that's past saving. At that point you're paying for the same repair over and over, and the honest advice is to put that money toward a door and hardware that will stay put.",
                      ],
                      [
                        "The door is already at the end of its life",
                        "An older door with rusted sections, failing springs and obsolete hardware is a door where a repair buys you months, not years. If it's already due for replacement, spending on an off-track repair first rarely makes sense.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    We'll tell you which side of that line your door is on during the free
                    estimate, and we won't push a new door if a repair genuinely solves it.
                  </p>
                </FadeUp>

                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    How to Keep It From Happening Again
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Off-track doors are almost always the end of a slow decline rather than a
                    random event. Three habits prevent most of them:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      [
                        "A yearly tune-up",
                        "Our preventive maintenance visit includes an inspection of springs, cables, rollers and hinges, lubrication of the moving parts, a balance check, and safety sensor testing. Loose brackets and flat-spotted rollers get caught while they're still cheap to fix.",
                      ],
                      [
                        "A balance check you can do yourself",
                        "Disconnect the opener and lift the door halfway by hand. It should stay there on its own. If it drops or rises, the springs are out of adjustment, and an unbalanced door leans on the tracks every time it moves.",
                      ],
                      [
                        "Watch and listen",
                        "A door that's getting louder, jerky, or slower is telling you something is dragging. Grinding and squealing are usually rollers and hinges; a rattle is loose hardware. Those are the weeks before an off-track call, and they're the cheap window to act.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    One more: keep the parking spot clear of obstructions, and don't park a car
                    nose-first against the door. A large share of the bent tracks we replace in
                    Fairfield came from a bumper, a ladder, or a bike that was left in the travel
                    path. If you want to go deeper on the routine checks, our{" "}
                    <Link to="/blog" className={linkClass}>
                      other garage door guides
                    </Link>{" "}
                    cover maintenance step by step.
                  </p>
                </FadeUp>

                {/* CTA */}
                <FadeUp>
                  <div className="mt-12 bg-crest-deep rounded-xl p-8 md:p-10">
                    <h2 className="font-display text-2xl md:text-3xl text-white">
                      Door off its track right now?
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      We're a licensed, insured, family-owned garage door company in Fairfield,
                      and we prioritise emergency calls across Fairfield, Vacaville, Napa,
                      Vallejo, Benicia, Sonoma, Sacramento and the wider Bay Area. Call us and
                      we'll talk through what you're seeing — estimates are free.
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
                      <h3 className="font-display text-lg">Don't force it</h3>
                      <p className="text-crest-deep/80 text-sm mt-2 leading-relaxed">
                        A hanging door is still under spring tension. Call or text us with a photo
                        and we'll tell you what we're looking at before you touch anything.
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