import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts } from "../data";

const post = blogPosts[4];

const faqs = [
  {
    q: "How often should I lubricate my garage door?",
    a: "Twice a year is the sweet spot — once in spring and once in fall. Use a garage-door-specific lubricant on the rollers, hinges, springs, and the opener chain or belt. Avoid thick grease, which attracts dust and grime that can actually speed up wear.",
  },
  {
    q: "How do I know if my garage door safety sensors are working?",
    a: "Wave an object (or your foot) through the beam while the door is closing. The door should stop and reverse immediately. If it doesn't, wipe the sensor lenses with a soft cloth, make sure they're aligned and pointing at each other, and try again. If it still won't reverse, call a pro.",
  },
  {
    q: "Should I hire a professional for garage door maintenance?",
    a: "For routine tasks like cleaning, lubricating, and sensor checks, DIY is fine. But springs, cables, and any adjustment of door balance involve stored tension that can cause serious injury. Those jobs are best left to a licensed technician — we recommend an annual professional tune-up.",
  },
];

export default function GarageDoorMaintenanceTipsPost() {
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
                <span className="text-white whitespace-nowrap">Maintenance Tips</span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Maintenance
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Essential Garage Door Maintenance Tips for Homeowners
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
                  August 31, 2026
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
                    alt="Garage door maintenance tips for Fairfield homeowners"
                    title="Garage Door Maintenance Tips Fairfield CA — Golden Coast Doors"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      Your garage door is the single largest moving part in your home, and it
                      opens and closes hundreds of times a month. A little routine attention
                      goes a long way toward keeping it smooth, quiet, and safe — and it can
                      save you from an expensive emergency repair down the road. These{" "}
                      <strong>garage door maintenance tips</strong> are simple enough to do
                      yourself, and they'll help your door last for years to come.
                    </p>
                  </div>
                </FadeUp>

                {/* Seasonal checklist */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Your Seasonal Maintenance Checklist
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Twice a year — once in spring and once in fall — is the ideal cadence for a
                    garage door once-over. Here's a quick checklist to work through:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Clean the door and tracks",
                        "Wipe down the panels and clear dust and debris from the vertical tracks. Never spray water directly into the opener or sensor housings.",
                      ],
                      [
                        "Inspect hardware",
                        "Look for loose bolts, worn rollers, and frayed cables. Tighten anything loose, but leave cable and spring adjustments to a pro.",
                      ],
                      [
                        "Check the weather seal",
                        "The rubber strip along the bottom keeps out water, pests, and drafts. If it's cracked or brittle, it's time to replace it.",
                      ],
                      [
                        "Test the balance",
                        "Disconnect the opener and lift the door halfway by hand. It should stay put. If it drops or rises, the spring tension needs professional attention.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Lubrication */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Lubrication Points That Matter Most
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Lubrication is the simplest thing you can do to quiet a noisy door and
                    reduce wear. Use a spray made specifically for garage doors — it penetrates
                    without leaving a greasy film that collects dirt.
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Hinges and pivot points on each panel",
                      "The rollers (steel rollers especially — nylon rollers only need the bearing lubricated)",
                      "The torsion spring above the door",
                      "The opener's chain, belt, or screw drive",
                      "The bearing plates and lift cables (a light coat only)",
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
                    One rule of thumb: never lubricate the track itself. It's designed to run
                    dry, and grease there just attracts grime that wears the rollers faster.
                  </p>
                </FadeUp>

                {/* Safety sensor testing */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    How to Test Your Safety Sensors
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    The photo-eye sensors near the bottom of the door are a critical safety
                    feature — they stop and reverse the door if anything crosses the beam while
                    it's closing. Testing them monthly takes about thirty seconds:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "With the door open, press the button to close it.",
                      "Wave a broom handle or your foot through the beam as the door descends.",
                      "The door should stop immediately and reverse back up.",
                      "If it doesn't, wipe the sensor lenses clean and make sure both units are aligned and their indicator lights are steady.",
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
                    If the door still won't reverse after cleaning and realigning, stop using it
                    and give us a call. A sensor that isn't working is a genuine safety hazard.
                  </p>
                </FadeUp>

                {/* Warning signs */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Common Warning Signs to Watch For
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    The best <strong>garage door maintenance</strong> is catching problems
                    before they turn into breakdowns. Here's what to listen and look for:
                  </p>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Noisy operation",
                        "Grinding, squealing, or rattling usually means dry or worn parts. Lubricate first — if the noise persists, a roller or bearing may need replacing.",
                      ],
                      [
                        "Slow or jerky movement",
                        "A door that stutters or hesitates could signal a failing opener, worn springs, or a door that's out of balance.",
                      ],
                      [
                        "The door closes unevenly",
                        "If one side touches down before the other, the door may be out of balance or the track could be misaligned.",
                      ],
                      [
                        "Visible wear on springs or cables",
                        "Rust, gaps in the spring coil, or frayed cables are all signs a failure is coming. These are not DIY fixes.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* When to call a pro */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    When to Call a Professional
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Plenty of maintenance is safe to DIY, but some jobs involve stored tension
                    that can cause serious injury. Leave these to a licensed technician:
                  </p>
                  <div className="mt-5 space-y-4">
                    {[
                      "Spring replacement or tension adjustment",
                      "Cable repair or replacement",
                      "Any work on the door's balance or torsion system",
                      "Track realignment or panel replacement",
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
                    A professional tune-up once a year is one of the best investments you can
                    make in your door. Our full list of{" "}
                    <Link
                      to="/services"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door services
                    </Link>{" "}
                    includes preventive maintenance visits that catch small issues early. And if
                    a problem is bigger than expected, our{" "}
                    <Link
                      to="/blog/garage-door-repair-cost-fairfield-ca"
                      className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                    >
                      garage door repair cost guide
                    </Link>{" "}
                    breaks down what a typical fix runs.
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
                      Want a professional once-over?
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Golden Coast Doors offers fast, friendly maintenance and tune-ups with
                      honest pricing and no surprises. We'll tell you exactly what your door
                      needs before any work begins.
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