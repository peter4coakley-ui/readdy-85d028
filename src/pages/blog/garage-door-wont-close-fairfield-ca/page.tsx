import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post = blogPosts[5];

const faqs = [
  {
    q: "Why won't my garage door close all the way?",
    a: "The most common culprits are misaligned or blocked photo-eye sensors, incorrect limit settings, or an obstruction in the track. In some cases a worn spring or a failing opener is to blame. Start with the sensors, then call a pro if it still won't close.",
  },
  {
    q: "Can I fix a misaligned garage door sensor myself?",
    a: "Often, yes. Gently realign the two sensor units so their lenses point directly at each other and wipe them clean. If the indicator lights turn steady and the door reverses on an object test, you're good. If the lights stay off or blinking, there may be a wiring issue that needs a technician.",
  },
  {
    q: "Why does my garage door go back up right after touching the floor?",
    a: "That's usually a sign the close-limit or down-force setting is off, so the door thinks it hit an obstacle and reverses. It can also be a safety sensor picking up a reflection or an object. Adjusting limit and force settings involves some know-how, so it's often safest to have a pro calibrate it.",
  },
  {
    q: "How much does it cost to fix a garage door that won't close?",
    a: "It depends on the cause. Sensor alignment or a simple limit adjustment is usually inexpensive, while a broken spring or a failed opener runs more. We break down typical prices in our garage door repair cost guide.",
  },
];

export default function GarageDoorWontClosePost() {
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
                <span className="text-white whitespace-nowrap">Door Won't Close</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Repair Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Garage Door Won't Close? Common Causes, Fixes, and When to Call a Pro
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
                  September 7, 2026
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <i className="ri-time-line text-crest-lime"></i>
                  7 min read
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
                    alt="Garage door that won't close being inspected by a Fairfield technician"
                    title="Garage Door Won't Close Fairfield CA — Golden Coast Doors"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      You hit the button, the door starts to lower, and then — it stops, or
                      reverses back up. A garage door that refuses to close is more than an
                      inconvenience; it leaves your home exposed and can point to a genuine
                      safety problem. The good news is most causes are easy to pinpoint. Here's
                      what's usually going on when your <strong>garage door won't close</strong>,
                      what you can safely check yourself, and when it's time to call a licensed
                      pro in Fairfield CA.
                    </p>
                  </div>
                </FadeUp>

                {/* Common reasons */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    The Most Common Reasons a Garage Door Won't Close
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Nine times out of ten, a door that won't close comes down to one of a
                    handful of issues. Here are the usual suspects, from most to least common:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Misaligned photo-eye sensors",
                        "The two sensors near the bottom of the door must point directly at each other. A bump or a shift in the mounting bracket can knock them out of line, and the door will refuse to close as a safety precaution.",
                      ],
                      [
                        "Blocked or dirty sensor lenses",
                        "Dust, spider webs, leaves, or even direct sunlight can interfere with the beam. A quick wipe and clearing the area often fixes it in seconds.",
                      ],
                      [
                        "Limit settings out of whack",
                        "If the close-limit or down-force setting is off, the door may think it's hit the floor too early and reverse, or stop a few inches short.",
                      ],
                      [
                        "Remote or wall button issues",
                        "Weak batteries, a stuck button, or signal interference can send an incomplete command. If the wall button works but the remote doesn't, the remote is likely the culprit.",
                      ],
                      [
                        "Worn or broken springs",
                        "If the springs can no longer counterbalance the door's weight, the opener may struggle and stall. A broken torsion spring is a serious issue that needs a professional immediately.",
                      ],
                      [
                        "Track obstruction or misalignment",
                        "A small object in the track, or a track that's been knocked out of alignment, can physically stop the door from descending.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* DIY checks */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Safe DIY Checks You Can Do Right Now
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Before you call anyone, run through these quick, no-risk checks. They resolve
                    a surprising number of "door won't close" calls in minutes:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Clear the area around the sensors and wipe both lenses with a soft, dry cloth.",
                      "Check that both sensor units are facing each other and their indicator lights are steady (not blinking).",
                      "Look along the tracks and remove any debris, toys, or rocks that might be in the way.",
                      "Swap the batteries in your remote, and test the wall button separately to isolate the problem.",
                    ].map((step, i) => (
                      <div key={i} className="flex items-start gap-4 bg-white border border-black/5 rounded-lg p-5">
                        <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep text-sm font-semibold">
                          {i + 1}
                        </span>
                        <p className="text-crest-deep/75 text-sm leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    If these don't fix it, don't force the door down manually — that can damage
                    the opener and, worse, put you in harm's way.
                  </p>
                </FadeUp>

                {/* Leave to a pro */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Fixes Best Left to a Licensed Professional
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Some issues involve stored tension, electrical components, or precise
                    calibration that's easy to get wrong. Leave these to a trained technician:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Broken or worn torsion springs (these hold enormous tension)",
                      "Frayed or snapped lift cables",
                      "Track realignment or panel repair",
                      "Adjusting limit, force, and travel settings on the opener",
                      "Any electrical or wiring fault on the opener or sensors",
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-4 bg-white border border-black/5 rounded-lg p-5">
                        <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crest-deep text-crest-lime">
                          <i className="ri-alert-line"></i>
                        </span>
                        <p className="text-crest-deep/75 text-sm leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    At Golden Coast Doors, our{" "}
                    <Link
                      to="/services"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door repair
                    </Link>{" "}
                    technicians diagnose the root cause and fix it right the first time — whether
                    it's a simple sensor realignment or a full{" "}
                    <Link
                      to="/blog/garage-door-spring-replacement-fairfield"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      spring replacement
                    </Link>
                    .
                  </p>
                </FadeUp>

                {/* Why ignoring is risky */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Why Ignoring a Door That Won't Close Is Risky
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    It's tempting to put it off, but a door that won't close reliably is worth
                    addressing fast for a few reasons:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Security",
                        "A garage door that stays partway open is an open invitation — not just to your garage, but often to your home through the interior door.",
                      ],
                      [
                        "Escalating damage",
                        "A door running out of balance strains the opener, springs, and cables. The longer it goes, the more expensive the repair becomes.",
                      ],
                      [
                        "Safety",
                        "A faulty sensor or a worn spring isn't just an annoyance — it's a genuine injury risk for your family, pets, and vehicles.",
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
                    Fairfield Garage Door Repair You Can Count On
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Golden Coast Doors is proud to serve <strong>Fairfield CA</strong> and the
                    surrounding Solano County communities, including Vacaville, Suisun City, and
                    Vallejo. If your door won't close — or shows any of the warning signs above —
                    we'll diagnose it honestly and give you a clear, no-pressure quote before any
                    work begins. We also handle{" "}
                    <Link
                      to="/services"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door installation
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/services"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door opener
                    </Link>{" "}
                    service, so we can get to the bottom of the problem no matter the cause.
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
                      Door won't close? We'll get it fixed.
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Call or message Golden Coast Doors for fast, honest diagnosis and a free
                      estimate. We serve Fairfield, Vacaville, Suisun City, Vallejo, and all of
                      Solano County.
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