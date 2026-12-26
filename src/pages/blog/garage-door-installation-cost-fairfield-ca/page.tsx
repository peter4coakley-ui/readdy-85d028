import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Link } from "react-router-dom";
import { FadeUp } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogPostSchema, buildFaqSchema } from "@/components/seo/schemas";
import { blogPosts, blogImage } from "../data";

const post = blogPosts[0];

const faqs = [
  {
    q: "How much does it cost to replace a 2-car garage door?",
    a: "In Fairfield and the wider Bay Area, a standard 16-foot double garage door typically runs $1,200 to $2,800 installed, depending on material, insulation rating, windows, and hardware. Premium options like wood or full-view glass push the price higher. The most accurate way to know is a free in-home estimate — every home measures slightly differently.",
  },
  {
    q: "Do you haul away the old door?",
    a: "Yes. Old door removal and disposal is included with every Golden Coast Doors installation. We take the old panels, tracks, springs, and hardware with us so you are never left with a pile of scrap metal in your driveway.",
  },
  {
    q: "How long does a garage door installation take?",
    a: "A standard single or double door install usually takes about 3 to 5 hours on site. If we are also replacing the opener or reworking older framing, it may run a bit longer. We confirm the timeline up front during your free estimate.",
  },
  {
    q: "Do you offer a warranty on new installations?",
    a: "Yes. Your new door is covered by the manufacturer's warranty on panels and finish, plus our workmanship guarantee on the installation. We walk you through exactly what is covered before we leave.",
  },
];

export default function GarageDoorCostPost() {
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
                <span className="text-white whitespace-nowrap">
                  Garage Door Installation Cost
                </span>
              </nav>
            </FadeUp>

            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-crest-lime uppercase">
                <span className="w-7 h-px bg-crest-lime/60" /> Cost Guide
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="font-display text-white text-3xl md:text-5xl leading-[1.1] tracking-tight font-medium mt-5">
                Garage Door Installation Cost in Fairfield, CA: What to Expect in 2026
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
                  August 21, 2026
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
                    src={blogImage}
                    alt="New garage door installation in Fairfield, CA"
                    title="Garage Door Installation Cost Fairfield CA — Golden Coast Doors"
                    className="w-full h-72 md:h-96 object-cover object-center rounded-xl border border-black/5"
                  />
                </FadeUp>

                <FadeUp>
                  <div className="mt-8 text-crest-deep/80 text-base md:text-lg leading-relaxed">
                    <p>
                      If you are shopping for a new garage door in Fairfield, the first
                      question is almost always the same: <strong>what is this going to
                      cost?</strong> The honest answer is that it depends — on the material,
                      the size of your opening, and the features you choose. Here, we break
                      down realistic 2026 pricing for the Fairfield and greater Bay Area
                      market so you can budget with confidence, not guesswork.
                    </p>
                  </div>
                </FadeUp>

                {/* Average prices */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Average Garage Door Installation Prices in Fairfield & the Bay Area
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Because labor and material costs run slightly higher across Solano and
                    Napa counties than the national average, expect to pay at the upper end
                    of typical ranges. Below are realistic installed prices for a standard
                    residential door, including removal of your old door.
                  </p>
                  <div className="mt-6 space-y-3">
                    {[
                      ["Steel (single-layer)", "$700 – $1,800"],
                      ["Steel (insulated double-layer)", "$1,200 – $2,800"],
                      ["Aluminum", "$1,200 – $3,000"],
                      ["Wood / carriage house", "$2,000 – $6,000+"],
                      ["Full-view glass (modern)", "$3,000 – $8,000+"],
                    ].map(([label, price]) => (
                      <div
                        key={label}
                        className="flex items-center justify-between bg-white border border-black/5 rounded-lg px-5 py-4"
                      >
                        <span className="text-crest-deep text-sm md:text-base font-medium">
                          {label}
                        </span>
                        <span className="font-display text-crest-deep text-sm md:text-base whitespace-nowrap">
                          {price}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-crest-deep/60 text-sm mt-4">
                    These are general ranges, not quotes — your exact price depends on the
                    factors below and a quick in-home measurement.
                  </p>
                </FadeUp>

                {/* What affects cost */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    What Affects the Cost of a New Garage Door
                  </h2>
                  <div className="mt-5 space-y-5">
                    {[
                      [
                        "Door size",
                        "A single 8×7 door is the most affordable. Double doors (typically 16×7) cost more, and oversized or custom-height openings add further material and labor.",
                      ],
                      [
                        "Insulation rating",
                        "Single-layer doors are cheapest but offer little insulation. A double- or triple-layer door with a higher R-value costs more upfront yet saves on energy and is quieter — a smart choice for attached garages.",
                      ],
                      [
                        "Windows",
                        "Adding window panels — or upgrading to decorative, insulated glass — raises the price. It also dramatically improves curb appeal and natural light.",
                      ],
                      [
                        "Hardware & finish",
                        "Standard hardware is economical. Decorative hinges, handles, premium color finishes, and wood-look overlays all add to the total.",
                      ],
                      [
                        "Opener",
                        "If you are replacing your opener at the same time, factor that in separately. A quality belt-drive or smart Wi-Fi opener is a worthwhile add-on we can bundle with the install.",
                      ],
                      [
                        "Old door removal",
                        "Removing and disposing of an existing door takes time and labor. At Golden Coast Doors, haul-away is always included — no hidden line item.",
                      ],
                    ].map(([title, body]) => (
                      <div key={title} className="bg-white border border-black/5 rounded-lg p-5">
                        <h3 className="font-display text-lg text-crest-deep">{title}</h3>
                        <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{body}</p>
                      </div>
                    ))}
                  </div>
                </FadeUp>

                {/* Pro vs DIY */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    Why Hire a Licensed & Insured Pro Instead of DIY
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A garage door can weigh 200 to 400 pounds, and its springs are under
                    extreme tension. One wrong move can cause serious injury or damage to
                    your vehicle and home. A licensed and insured professional has the
                    training, the right tools, and the experience to handle the weight,
                    balance, and safety sensors correctly the first time.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Beyond safety, a professional install protects your warranty. Most
                    manufacturers only honor their coverage when the door is installed by a
                    qualified technician — a DIY mistake can void it entirely.
                  </p>
                </FadeUp>

                {/* How we handle installs */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    How Golden Coast Doors Handles Your Installation
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    We keep the process simple and transparent. It starts with a{" "}
                    <Link to="/contact" className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime">
                      free estimate
                    </Link>{" "}
                    where we measure your opening, walk through material and feature options,
                    and give you a clear, written price — no surprises later.
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {[
                      "Free, no-pressure estimate with exact measurements",
                      "Old door removal and haul-away included",
                      "Careful installation of panels, tracks, springs, and hardware",
                      "Opener setup and programming if you choose to add one",
                      "Full balance, alignment, and safety-sensor fine-tuning before we leave",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-crest-deep/80">
                        <span className="w-5 h-5 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep shrink-0 mt-0.5">
                          <i className="ri-check-line text-xs"></i>
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    Curious what a finished install looks like? Browse our{" "}
                    <Link to="/projects" className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime">
                      recent projects
                    </Link>{" "}
                    and see the range of doors we have installed across Fairfield, Vacaville,
                    and Napa.
                  </p>
                </FadeUp>

                {/* Timeline + warranty */}
                <FadeUp>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep mt-12">
                    How Long Does It Take & What's Covered?
                  </h2>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    A standard residential install usually takes about <strong>3 to 5 hours
                    on site</strong>. If we are also replacing the opener or reworking older
                    framing, it can run longer — but we always confirm the timeline during
                    your estimate so there are no surprises.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    When it comes to protection, you are covered twice. Your new door carries
                    the <strong>manufacturer's warranty</strong> on panels and finish, and our{" "}
                    <strong>workmanship guarantee</strong> backs the installation itself. We
                    explain exactly what each covers before we leave your driveway.
                  </p>
                  <p className="text-crest-deep/80 text-base leading-relaxed mt-4">
                    To see everything we offer — from new installs to spring replacement and
                    opener service — take a look at our full{" "}
                    <Link to="/services" className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime">
                      garage door services
                    </Link>.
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
                      Ready to price out your new door?
                    </h2>
                    <p className="text-white/65 mt-3 max-w-xl">
                      Get a free, no-obligation estimate from Golden Coast Doors. We will
                      measure your opening, walk through your options, and give you a clear
                      price.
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
                        {blogPosts.filter((p) => p.slug !== post.slug).length === 0 && (
                          <p className="text-sm text-crest-deep/50">
                            More guides are on the way. Check back soon.
                          </p>
                        )}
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