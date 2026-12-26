import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import { Link } from "react-router-dom";
import { FadeUp, Stagger, StaggerItem, SlideUpLine } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildWebPageSchema } from "@/components/seo/schemas";

const values = [
  {
    icon: "ri-shield-check-line",
    title: "Licensed & Insured",
    desc: "Every job is fully covered. We carry liability insurance and hold all required California state licenses.",
  },
  {
    icon: "ri-heart-line",
    title: "Homeowner First",
    desc: "We treat every home like our own. No upselling, no unnecessary work — just what your door actually needs.",
  },
  {
    icon: "ri-timer-line",
    title: "Show Up on Time",
    desc: "We respect your schedule. We arrive when we say we will and finish when we say we will.",
  },
  {
    icon: "ri-award-line",
    title: "Quality Parts Only",
    desc: "Name-brand springs, openers, and hardware rated for 15,000+ cycles. Cheap parts break. Ours don&apos;t.",
  },
];

const serviceArea = [
  "Fairfield", "Vacaville", "Napa", "Vallejo",
  "Benicia", "Suisun City", "Dixon", "American Canyon",
];

const workerImage =
  "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/594eb329-0ed0-4eab-9362-aec1a0ca2833_compressed_goldencoastdoors_1785687731_3954944474500942419_77481360146.webp";

const doorImage =
  "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/9512ae81-9f09-4d67-ba8d-ff53acfe3f87_compressed_goldencoastdoors_1760120105_3740481005712204798_77481360146.webp";

export default function AboutPage() {
  return (
    <div className="bg-crest-cream">
      <JsonLd
        data={buildWebPageSchema({
          type: "AboutPage",
          name: "About Golden Coast Doors",
          description:
            "Golden Coast Doors is a licensed and insured garage door company serving Fairfield and the surrounding Bay Area. Family-owned, community-focused, and committed to doing the job right every time.",
          path: "/about",
        })}
      />
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Who we are"
          title={
            <>
              A local crew built on{" "}
              <em className="not-italic text-crest-lime">quality</em>,<br />
              driven by trust.
            </>
          }
          description="Golden Coast Doors is a licensed and insured garage door company serving Fairfield and the surrounding Bay Area. Family-owned, community-focused, and committed to doing the job right every time."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "About" },
          ]}
          meta={[
            { label: "Licensed & Insured", value: "Yes" },
            { label: "Free Estimates", value: "Yes" },
            { label: "Same-Day", value: "Available" },
            { label: "Service Area", value: "Bay Area" },
          ]}
          accentImage={workerImage}
        />

        {/* Mission */}
        <section className="bg-crest-cream py-20 md:py-24">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <FadeUp>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                    <span className="w-6 h-px bg-crest-deep/40" /> Our mission
                  </span>
                </FadeUp>
                <h2 className="font-display text-4xl md:text-5xl text-crest-deep leading-tight mt-5">
                  <SlideUpLine as="div">No shortcuts.</SlideUpLine>
                  <SlideUpLine as="div" delay={0.08}>Just quality</SlideUpLine>
                  <SlideUpLine as="div" delay={0.16}>
                    <span className="text-crest-lime">every time.</span>
                  </SlideUpLine>
                </h2>
              </div>
              <FadeUp delay={0.15} className="lg:col-span-7 text-crest-deep/75 text-lg leading-relaxed space-y-5">
                <p>
                  Golden Coast Doors started with a simple belief: homeowners
                  deserve a garage door contractor they can actually trust. One
                  who shows up on time, charges a fair price, uses quality parts,
                  and stands behind their work.
                </p>
                <p>
                  We have built our reputation job by job across Fairfield,
                  Vacaville, Napa, and Vallejo. Every technician we send out
                  represents our name — and we hold them to the highest standard.
                </p>
                <Stagger className="grid grid-cols-3 gap-4 pt-4" stagger={0.1}>
                  <StaggerItem>
                    <div className="font-display text-4xl text-crest-lime">100%</div>
                    <div className="text-xs text-crest-deep/60 mt-1">
                      Jobs fully insured
                    </div>
                  </StaggerItem>
                  <StaggerItem>
                    <div className="font-display text-4xl text-crest-lime">Free</div>
                    <div className="text-xs text-crest-deep/60 mt-1">
                      Estimates, always
                    </div>
                  </StaggerItem>
                  <StaggerItem>
                    <div className="font-display text-4xl text-crest-lime">8+</div>
                    <div className="text-xs text-crest-deep/60 mt-1">
                      Cities served
                    </div>
                  </StaggerItem>
                </Stagger>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* Project photo */}
        <section className="bg-white py-20 md:py-24">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <FadeUp className="rounded-xl overflow-hidden">
                <img
                  src={doorImage}
                  alt="Golden Coast Doors completed modern garage door installation"
                  className="w-full h-80 object-cover object-center rounded-xl"
                />
              </FadeUp>
              <FadeUp delay={0.15}>
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                  <span className="w-6 h-px bg-crest-deep/40" /> The work
                </span>
                <h2 className="font-display text-3xl md:text-4xl text-crest-deep leading-tight mt-4">
                  Every install reflects our commitment to the Golden Coast standard.
                </h2>
                <p className="text-crest-deep/70 mt-4 leading-relaxed">
                  Whether it is a fresh installation or a complex spring system
                  conversion, our crew takes the same meticulous approach every
                  single time. The door in the photo is not our best work — it is
                  our typical work.
                </p>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 bg-crest-lime text-crest-deep mt-6 px-6 py-3 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-limeSoft transition-colors"
                >
                  View all projects
                  <i className="ri-arrow-right-up-line"></i>
                </Link>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-crest-cream py-20 md:py-24">
          <div className="px-6 md:px-12">
            <FadeUp className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
              <h2 className="font-display text-4xl md:text-5xl text-crest-deep leading-tight max-w-xl">
                What we live by on every job.
              </h2>
              <p className="text-crest-deep/70 max-w-md text-base leading-relaxed">
                These are not marketing bullet points. They are the actual
                standards we hold every technician to on every visit.
              </p>
            </FadeUp>
            <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" stagger={0.08}>
              {values.map((v) => (
                <StaggerItem
                  key={v.title}
                  className="bg-white border border-black/5 rounded-lg p-6 hover:border-crest-lime transition-colors"
                >
                  <span className="w-11 h-11 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime">
                    <i className={`${v.icon} text-xl`}></i>
                  </span>
                  <h3 className="font-display text-xl text-crest-deep mt-5">
                    {v.title}
                  </h3>
                  <p className="text-sm text-crest-deep/70 mt-2 leading-relaxed">
                    {v.desc}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* Service area */}
        <section className="bg-crest-deep py-20 md:py-24">
          <div className="px-6 md:px-12">
            <FadeUp className="max-w-2xl mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-lime uppercase">
                <span className="w-6 h-px bg-crest-lime/60" /> Service area
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-white leading-tight mt-5">
                Serving the Bay Area and beyond.
              </h2>
              <p className="text-white/65 mt-4 leading-relaxed">
                Based in Fairfield, CA — we respond quickly throughout Solano
                and Napa counties.
              </p>
            </FadeUp>

            <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-4" stagger={0.06}>
              {serviceArea.map((city) => (
                <StaggerItem
                  key={city}
                  className="bg-crest-bg/30 border border-white/10 rounded-lg px-5 py-4 text-center"
                >
                  <span className="font-display text-xl text-white">{city}</span>
                  <div className="text-xs text-white/50 mt-1">California</div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-crest-cream py-16 md:py-20">
          <div className="px-6 md:px-12">
            <FadeUp>
              <div className="bg-crest-lime rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <h3 className="font-display text-3xl md:text-4xl text-crest-deep leading-tight">
                    Need a door repaired or replaced?
                  </h3>
                  <p className="text-crest-deep/75 mt-3">
                    Call us, text us, or fill out our form. Free estimates on
                    every job. Same-day service available.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="tel:7074190434"
                    className="inline-flex items-center gap-2 bg-crest-deep text-crest-lime px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-bg transition-colors"
                  >
                    <i className="ri-phone-fill"></i>
                    (707) 419-0434
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 border-2 border-crest-deep text-crest-deep px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-deep hover:text-crest-lime transition-colors"
                  >
                    Free Estimate
                    <i className="ri-arrow-right-up-line"></i>
                  </Link>
                </div>
              </div>
            </FadeUp>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}