import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post =
  blogPosts.find((p) => p.slug === "/blog/how-to-choose-garage-door-company-fairfield") ||
  blogPosts[blogPosts.length - 1];

const linkClass =
  "text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime";

const questionsToAsk = [
  {
    q: "Are you licensed and insured?",
    why: "Ask for the license number and a certificate of insurance, not a verbal yes. This is the question that decides who pays if something goes wrong on your property.",
  },
  {
    q: "Is the estimate written and itemized?",
    why: "An itemized estimate separates the door from the hardware from the labor. A single lump sum can hide a substitution later.",
  },
  {
    q: "What brand and cycle rating are the springs?",
    why: "Springs are the part that fails. If the answer is vague, that is usually the answer.",
  },
  {
    q: "Who actually installs it — your crew or a subcontractor?",
    why: "You are hiring the people who will be in your garage, and the ones who will come back if something is wrong.",
  },
  {
    q: "What does the warranty cover, and for how long?",
    why: "Ask separately about the door, the springs and the labor. They are usually three different answers.",
  },
  {
    q: "What happens if the door still isn't right?",
    why: "A company with a real local presence answers this without hesitating. It is also the question that exposes a call center.",
  },
];

const redFlags = [
  {
    title: "A verbal-only estimate",
    body: "If nothing is written down, nothing is agreed. The number you were told is not the number you will be asked for once the old door is off.",
  },
  {
    title: "Pressure to replace a door that can be repaired",
    body: "A door that has dropped on one side because a spring snapped does not need a new door. If the first recommendation is replacement before anyone has looked at the springs, cables and track, you are being sold to rather than diagnosed.",
  },
  {
    title: "No license and no insurance",
    body: "A cash-only price from someone who cannot produce either is not a discount. It means the risk of damage or injury on your property sits with you.",
  },
  {
    title: "No written scope of work",
    body: "Which door, which color, which glazing, which springs, what is being removed and hauled away. If it is not listed, it is not included.",
  },
  {
    title: "Unbranded or unknown springs",
    body: "Springs with no brand and no cycle rating are the single most common way a job gets cheaper without looking cheaper.",
  },
  {
    title: "No warranty of any kind",
    body: "A company that will not put coverage in writing is telling you what it expects to happen after it leaves.",
  },
  {
    title: "A price far below everyone else's",
    body: "There is no secret wholesale channel that makes a legitimate spring replacement half the going rate. Something in the job is thinner — usually the parts, sometimes the balance and testing.",
  },
];

export default function HowToChooseGarageDoorCompanyPost() {
  return (
    <div className="bg-crest-cream">
      <JsonLd
        data={buildBlogPostSchema({
          slug: post.slug,
          headline: "How to Choose a Garage Door Company in Fairfield, CA",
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
                <span className="text-white whitespace-nowrap">Choosing a Company</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Buyer&apos;s Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                How to Choose a Garage Door Company in Fairfield, CA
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
                  December 10, 2026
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
                    alt="Finished garage door installation on a Fairfield, CA home, with the door closed and balanced on its tracks"
                    title="How to Choose a Garage Door Company in Fairfield, CA — Golden Coast Doors"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      Check five things before you book anyone: that the company is licensed and
                      insured, that the estimate is free and written, which springs and parts they
                      actually use, who will be doing the work, and what the warranty covers. A good
                      company diagnoses the problem before quoting it, does not push a new door when
                      a repair will do, and puts the work in writing. The rest of this guide explains
                      how to check each of those things, and what a bad answer sounds like.
                    </p>
                  </div>
                </FadeUp>

                {/* Licensing */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Start With Licensing and Insurance
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    This is not paperwork for its own sake — it is the question of who absorbs the
                    cost when something goes wrong. Two separate things are being asked for here, and
                    they cover different risks.
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      [
                        "The license",
                        "A license is what makes the company accountable to someone other than you. Ask for the number rather than a yes, and ask that it appear on the written estimate. A company that cannot produce it is operating outside the system you would rely on if the work failed.",
                      ],
                      [
                        "The certificate of insurance",
                        "This is the one people skip. A certificate of insurance is what covers your property if the door is dropped, a panel is damaged, or the garage opening is left wrong — and what covers the worker if someone is hurt in your garage. Ask for the certificate, not a verbal assurance. If a company will not send it before the job, that is your answer.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 bg-white border-l-4 border-crest-lime rounded-lg p-5">
                    <p className="text-crest-deep/80 text-sm leading-relaxed">
                      <strong className="text-crest-deep">Why the cheap cash quote is not a bargain:</strong>{" "}
                      a garage door is a heavy object under spring tension working above a vehicle
                      and often below a bedroom. When an unlicensed operator damages your door or
                      someone gets hurt on the job, there is no insurance to call and no license to
                      complain to. The saving you were offered is the risk you agreed to carry.
                    </p>
                  </div>
                </FadeUp>

                {/* Estimate & diagnosis */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Get a Written Estimate — and a Real Diagnosis
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A free estimate is standard, and it should be written. But the estimate is only
                    worth reading if it came from someone who actually looked at the door. The
                    difference between a diagnosis and a guess shows up in the first two minutes of
                    the conversation.
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      [
                        "What a real estimator asks",
                        "The size and style of the door, what it is doing and when it started, whether the opener runs when the door does not, whether there is a bang or a grinding noise, and usually a photo of the inside of the garage showing the springs and tracks. Those questions exist to narrow down a cause, not to fill in a form.",
                      ],
                      [
                        "Why a phone quote without seeing the door is often wrong",
                        "Two doors that look identical from the street can carry different springs, different track configurations and different opener setups. A price given over the phone is a price for an average door, and the average door is not the one in your garage. It is also the number most likely to change once the old door is off.",
                      ],
                      [
                        "Diagnosing the cause, not naming a part",
                        "A door that will not open is not automatically a broken spring. It can be a snapped cable, a roller seized in the track, a door binding because the track is out of alignment, a stripped opener gear, or a safety sensor interrupting travel. The repair and the cost are different for each, which is why the same symptom can produce three different quotes from three companies — and only one of them is right.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    A written estimate should also state the scope: which door or which parts, what
                    is being removed, whether haul-away is included, and what the total is. Our{" "}
                    <Link to="/process" className={linkClass}>
                      four-step process
                    </Link>{" "}
                    is built this way — free estimate first, then the work, then a walkthrough — so
                    the number you agree to is the number on the page.
                  </p>
                </FadeUp>

                {/* Parts & springs */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Ask About Parts and Spring Ratings
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Two spring replacements can look identical on an invoice and behave completely
                    differently two years later. The difference is the part, and the part is where
                    most of the invisible cost-cutting happens.
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      [
                        "Name-brand hardware versus cheap imports",
                        "Springs, openers, hinges and rollers from established manufacturers are made to a published specification, which means the rating on the box can be checked. Generic imports often cannot tell you what steel they are wound from. The hardware is not the visible part of the job, which is exactly why it is the easiest thing to quietly downgrade.",
                      ],
                      [
                        "What a cycle actually is",
                        "A cycle is one full open and one full close. One cycle, not one day. So a spring rated for 15,000 cycles is rated for roughly 15,000 openings and closings — and a door used twice a day reaches that in about twenty years, while a busy household opening it six times a day gets there in under seven. This is the number worth comparing, because it is the one that decides when you pay for this again.",
                      ],
                      [
                        "Why the cheapest spring costs the most",
                        "A builder-grade spring can be rated at a fraction of the cycles of a high-cycle spring, at a price that is lower but nowhere near proportionally lower. You pay the labor twice, and the second time usually arrives at an inconvenient moment. High-cycle springs rated for 15,000+ open/close cycles are what we fit, and the reason is arithmetic rather than preference.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    Related parts are worth one question too: are the rollers nylon or steel, are the
                    hinges rated for the door's weight, and is the opener sized for it. A heavier door
                    hung on hardware meant for a lighter one is a short-lived installation no matter
                    how good the door is. If you want the cost side in detail, our{" "}
                    <Link
                      to="/blog/garage-door-spring-replacement-cost-fairfield-ca"
                      className={linkClass}
                    >
                      spring replacement cost guide
                    </Link>{" "}
                    breaks down what drives the price.
                  </p>
                </FadeUp>

                {/* Who does the work */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Confirm Who Does the Work — and When
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A company can be perfectly legitimate and still subcontract the actual install to
                    whoever is available. That is not automatically bad, but it changes who stands
                    behind the work, and it is worth knowing before you book rather than after.
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      [
                        "Local crew versus subcontracted labor",
                        "When the same crew installs and services doors across the area, they know the housing stock — the older openings that are never quite square, the tracts where every door is a standard size, the streets where salt air has already chewed through the bottom section of a steel door. It also means the person who returns for warranty work is the person who did the job.",
                      ],
                      [
                        "Timing: standard versus custom",
                        "A standard door in a standard size is typically a 1–3 day turnaround to install. A custom door built to your opening runs 4–8 weeks, because it is being manufactured rather than pulled from stock. Any company quoting a custom door for next week is either not being straight with you or is about to substitute something standard.",
                      ],
                      [
                        "What same-day service should actually mean",
                        "Same-day matters for two situations: a broken spring, which leaves the door unusable and often traps a car, and a door off its track, which is a safety problem. It should mean the call is prioritized and the work is done that day when the schedule allows — not a promise made on every enquiry regardless of what is wrong.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Warranty & walkthrough */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Check the Warranty and the Final Walkthrough
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A warranty is only useful if you can find it later, and a walkthrough is only
                    useful if someone actually performs it. Both are easy to promise and easy to skip.
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      [
                        "Ask what is covered, and separately, for how long",
                        "Door, springs, opener and labor are usually four different answers with four different durations. Ask each one out loud and get it written down or emailed. “It's covered” without a duration is not coverage.",
                      ],
                      [
                        "Watch what the walkthrough actually tests",
                        "The door should be run by hand first to confirm balance, then with the opener, then the safety reverse should be tested with an obstruction, and the sensors checked for alignment. The opener and any remotes or keypad should be programmed before the technician leaves, not left as a follow-up.",
                      ],
                      [
                        "Get the details in writing or by email",
                        "Warranty terms, service information and the specifics of what was installed. Two years from now, when you are trying to remember which springs went in, that email is the difference between a quick answer and starting over.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Questions to ask */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Questions to Ask Before You Book
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Six questions, and what each one is actually protecting you from:
                  </p>
                  <div className="mt-5 space-y-3">
                    {questionsToAsk.map((item, i) => (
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

                {/* Red flags */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Red Flags to Walk Away From
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    None of these are subtle once you know what you are looking at. Any one of them is
                    a reason to get another estimate before you agree to anything.
                  </p>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {redFlags.map((flag) => (
                      <div key={flag.title} className="bg-white border border-black/5 rounded-lg p-5">
                        <div className="flex items-center gap-2.5">
                          <span className="w-7 h-7 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime shrink-0">
                            <i className="ri-alert-line text-sm"></i>
                          </span>
                          <h3 className="font-display text-sm md:text-base text-crest-deep leading-snug">
                            {flag.title}
                          </h3>
                        </div>
                        <p className="text-crest-deep/70 text-sm leading-relaxed mt-2">{flag.body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Local crew */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    A Local Crew Versus a Call-Center Operation
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    On a one-off repair, the difference between a local company and a national call
                    center can feel invisible. It shows up on the second visit — which is exactly the
                    visit a warranty depends on.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A company based in the area is the one that comes back. If a spring fails early
                    because of a part defect, or a door has settled out of balance after a few weeks
                    of use, the person who returns is someone whose business depends on the streets
                    they drive through. A dispatch network that routes calls to whoever is nearest has
                    no such stake: the next call is a new number, and last month's job is not their
                    problem.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    It matters more for emergencies. A broken spring at seven in the evening with a
                    car trapped inside is not a scheduling preference — it is the moment you find out
                    whether the number you called connects to a local crew who can actually come, or
                    to a call center that can only take a message. Our{" "}
                    <Link to="/services" className={linkClass}>
                      garage door services
                    </Link>{" "}
                    cover Fairfield, Vacaville, Napa, Vallejo, Benicia, Sonoma, Sacramento and the
                    surrounding Bay Area from a base in Fairfield, so the same people who install are
                    the ones who come back. For spring work specifically, the dedicated{" "}
                    <Link
                      to="/garage-door-spring-replacement-fairfield-ca"
                      className={linkClass}
                    >
                      spring replacement service
                    </Link>{" "}
                    sets out exactly what the visit includes.
                  </p>
                </FadeUp>

                {/* CTA */}
                <FadeUp>
                  <div className="mt-12 bg-crest-deep rounded-xl p-8 md:p-10">
                    <h2 className="font-display text-2xl md:text-3xl text-white">
                      Want a free, written estimate instead of a phone guess?
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Tell us what the door is doing — or send a photo — and we will come out, diagnose
                      it properly and put the quote in writing. Free estimates across Fairfield and the
                      surrounding Bay Area. Call or text (707) 419-0434, or email{" "}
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
                      <h3 className="font-display text-lg">Comparing estimates?</h3>
                      <p className="text-crest-deep/80 text-sm mt-2 leading-relaxed">
                        Send us the quote you were given and we will tell you what is missing from it —
                        no pressure, no upselling.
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