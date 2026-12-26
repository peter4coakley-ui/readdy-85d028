import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post = blogPosts[6];

const faqs = [
  {
    q: "How long do garage door openers last?",
    a: "Most openers last 10 to 15 years with routine maintenance. If yours is older than that — or you're noticing grinding noise, slow response, or a door that struggles to open — it's often more cost-effective to upgrade to a new unit than to keep repairing an aging one.",
  },
  {
    q: "What is the difference between a belt-drive and a chain-drive opener?",
    a: "A chain-drive uses a metal chain and is the most affordable and durable option, but it's also the noisiest. A belt-drive uses a reinforced rubber belt, so it runs noticeably quieter — the better choice for garages attached to living space or bedrooms above. Both move the door the same way; the main trade-off is noise versus price.",
  },
  {
    q: "Can I install a garage door opener myself?",
    a: "Technically yes, but we recommend against it. A safe, smooth install requires proper door balance, correct spring tension, precise sensor alignment, and a final safety-reverse test. Getting any of these wrong can damage the door or create a serious safety hazard. A licensed pro completes the job and verifies everything works safely.",
  },
  {
    q: "Do smart openers still work during a power outage?",
    a: "Only if they include a battery backup. Standard openers — smart or not — go dead when the power goes out, which means you can't open the door at all. A battery-backup unit keeps the door working through short outages, so it's a smart upgrade for anyone who relies on garage access during storms or blackouts.",
  },
];

export default function GarageDoorOpenerInstallationFairfieldCAPost() {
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
                <span className="text-white whitespace-nowrap">Opener Installation</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Opener Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Garage Door Opener Installation & Upgrades in Fairfield, CA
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
                  September 14, 2026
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
                    alt="Garage door opener installation and upgrade in Fairfield CA"
                    title="Garage Door Opener Installation Fairfield CA — Golden Coast Doors"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      Your garage door opener is the motor that quietly does the heavy lifting
                      every single day — and it's easy to forget about until it stops working.
                      Whether you're upgrading to a quiet, Wi-Fi-connected unit or replacing an
                      aging motor, a professional{" "}
                      <strong>garage door opener installation in Fairfield, CA</strong> is one
                      of the best value upgrades you can make to your home. Here's what every
                      homeowner should know before making the switch.
                    </p>
                  </div>
                </FadeUp>

                {/* Why upgrade */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Why Upgrade to a Smart / Wi-Fi Opener?
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    The latest generation of openers does far more than open and close your
                    door. A smart opener connects to your home's Wi-Fi and gives you control
                    right from your phone:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Open and close from anywhere",
                        "Forgot to close the door before leaving? You can close it (or check its status) from the app, whether you're at work or across the country.",
                      ],
                      [
                        "Real-time activity alerts",
                        "Get a notification the moment your door opens or closes — useful for knowing when the kids get home from school or catching unusual activity.",
                      ],
                      [
                        "Home-automation integration",
                        "Smart openers work with Amazon Alexa, Google Assistant, and other platforms, so you can add the garage door to routines, schedules, and voice commands.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Opener types */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    The Main Opener Types, Compared
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Not all openers are the same. The drive mechanism is what moves the door,
                    and it has a big effect on noise, cost, and durability.
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Chain-drive",
                        "The workhorse. A metal chain pulls the door along the rail. It's the most affordable and reliable option, but it's also the loudest — best for detached garages where noise doesn't matter.",
                      ],
                      [
                        "Belt-drive",
                        "Uses a reinforced rubber belt instead of a chain. Significantly quieter than chain-drive, making it ideal for attached garages or homes with a room above the garage. Costs a bit more upfront.",
                      ],
                      [
                        "Screw-drive",
                        "Moves the door along a threaded steel rod. Fewer moving parts means less maintenance, but it can be noisy and is more sensitive to temperature swings.",
                      ],
                      [
                        "Wall-mount (jackshaft)",
                        "Mounts on the wall beside the door rather than on the ceiling. It frees up overhead space, runs very quietly, and is a favorite for high-lift or vaulted-ceiling garages. Generally the priciest option.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Features worth paying for */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Features Worth Paying For
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    When you're choosing a new opener, a handful of features deliver real,
                    everyday value:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Wi-Fi connectivity — smartphone control and activity alerts",
                      "Battery backup — keeps the door working during power outages",
                      "Safety reversing sensors — stops and reverses the door if anything crosses its path",
                      "Quiet operation — a belt-drive or jackshaft unit that won't rattle the whole house",
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-4 bg-white border border-black/5 rounded-lg p-5">
                        <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep text-sm font-semibold">
                          {i + 1}
                        </span>
                        <p className="text-crest-deep/75 text-sm leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Signs you need replacement */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Signs Your Opener Needs Replacement
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Openers don't usually fail all at once — they give you warnings first. If
                    you notice any of these, it's time to consider a new unit:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Age",
                        "Most openers last 10 to 15 years. If yours is in that range, repairs are often a short-term fix on borrowed time.",
                      ],
                      [
                        "Grinding or straining noise",
                        "A motor that groans, grinds, or struggles is working too hard — a sign of internal wear or a door that's out of balance.",
                      ],
                      [
                        "No safety reverse",
                        "If the door no longer stops and reverses when it hits an obstacle, it's a serious safety hazard and needs immediate attention.",
                      ],
                      [
                        "Inconsistent response",
                        "If the door only opens sometimes, or the remote works intermittently, the electronics may be failing.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Why pro installation */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Why Professional Installation Matters
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A garage door opener isn't a plug-and-play appliance. Installing one
                    correctly involves several steps that affect both safety and how smoothly
                    the door runs:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Door balance — an unbalanced door wears out the opener and is a safety risk",
                      "Spring tension — the springs do the real lifting, and they must be tensioned correctly first",
                      "Sensor alignment — the safety reversing sensors need precise alignment to work reliably",
                      "Safety testing — a final reverse and force test confirms the door stops and reverses properly",
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-4 bg-white border border-black/5 rounded-lg p-5">
                        <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-crest-deep text-crest-lime">
                          <i className="ri-shield-check-line"></i>
                        </span>
                        <p className="text-crest-deep/75 text-sm leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Cost factors */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What Affects the Cost of Opener Installation?
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    The final price depends on a few variables, so an honest quote always comes
                    after seeing your specific setup. The main factors are:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Opener type",
                        "Chain-drive units are the most economical, belt-drive sits in the middle, and wall-mount jackshaft openers are typically the most expensive.",
                      ],
                      [
                        "Horsepower",
                        "Heavier doors (double-wide, wood, or insulated) need a more powerful motor, which adds cost but ensures the opener isn't overworked.",
                      ],
                      [
                        "Added features",
                        "Wi-Fi, battery backup, and smart-home integration each add to the unit price.",
                      ],
                      [
                        "Labor and complexity",
                        "Standard swaps are straightforward, but high-lift rails, unusual ceilings, or removal of an old unit can add time and cost.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-5">
                    For a deeper look at what repairs and replacements typically run, check out
                    our{" "}
                    <Link
                      to="/blog/garage-door-repair-cost-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door repair cost guide
                    </Link>
                    . And once your new opener is in, a little routine upkeep keeps it running
                    quietly for years — our{" "}
                    <Link
                      to="/blog/garage-door-maintenance-tips"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door maintenance tips
                    </Link>{" "}
                    cover the simple steps.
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
                      Ready for a quieter, smarter garage?
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Golden Coast Doors installs and upgrades openers across Fairfield, CA and
                      the surrounding area — with honest pricing, quality workmanship, and a
                      full safety check before we leave.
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
                        opener needs — before anything is booked.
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