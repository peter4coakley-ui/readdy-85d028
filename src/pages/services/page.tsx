import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import { Link } from "react-router-dom";
import { FadeUp, Stagger, StaggerItem, SlideUpLine } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildServiceListSchema } from "@/components/seo/schemas";

type Service = {
  code: string;
  title: string;
  summary: string;
  details: string[];
  image: string;
  tags: string[];
  link?: { label: string; to: string };
};

const services: Service[] = [
  {
    code: "01",
    title: "New Door Installation",
    summary:
      "Full residential garage door installation. We measure, remove the old door, install the new one, and fine-tune everything before we leave.",
    details: [
      "Steel, aluminum, wood, and full-view glass doors",
      "Custom sizing and color options available",
      "All brands and styles — modern, traditional, carriage house",
      "Old door removal and disposal included",
    ],
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/dcb0183c-da98-4545-9f63-81d732f53098_compressed_goldencoastdoors_1785687731_3954944495313201492_77481360146.webp",
    tags: ["Residential", "Commercial", "Custom"],
  },
  {
    code: "02",
    title: "Garage Door Repair",
    summary:
      "From a dented panel to a door completely off track, we diagnose the problem, explain the fix, and get your door working again — the right way.",
    details: [
      "Off-track and misaligned door repair",
      "Broken or bent panel replacement",
      "Weather seal and bottom rubber replacement",
      "Hinge, roller, and bracket replacement",
    ],
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/9512ae81-9f09-4d67-ba8d-ff53acfe3f87_compressed_goldencoastdoors_1760120105_3740481005712204798_77481360146.webp",
    tags: ["Same-Day", "Emergency", "Panels"],
  },
  {
    code: "03",
    title: "Opener Installation & Repair",
    summary:
      "Smart or standard — we install and repair all opener brands. Belt drive, chain drive, jackshaft, and Wi-Fi enabled systems.",
    details: [
      "LiftMaster, Chamberlain, Genie, Craftsman brands",
      "Smart phone connectivity and keypad entry setup",
      "Remote and keypad programming",
      "Opener sensor alignment and safety testing",
    ],
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/a3e910e6-c9d3-4610-8ad7-516f42912fd0_compressed_goldencoastdoors_1760120104_3740481005334751696_77481360146.webp",
    tags: ["Wi-Fi", "LiftMaster", "Belt Drive"],
  },
  {
    code: "04",
    title: "Spring Replacement",
    summary:
      "Springs are the heart of your garage door. When they break, we replace them with high-cycle springs that last 15,000+ open/close cycles.",
    details: [
      "Torsion and extension spring replacement",
      "High-cycle springs rated 15,000+ cycles",
      "Full door balance check and adjustment after replacement",
      "Emergency same-day spring service available",
    ],
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/d08b596e-ced0-44d8-b4b9-53f6359ad32c_compressed_goldencoastdoors_1768510539_3810865073762748028_77481360146.webp",
    tags: ["Torsion", "Extension", "Emergency"],
    link: {
      label: "Garage door spring replacement in Fairfield",
      to: "/garage-door-spring-replacement-fairfield-ca",
    },
  },
  {
    code: "05",
    title: "Cable & Roller Service",
    summary:
      "Frayed cables and worn rollers are common failure points. We replace with heavy-duty hardware and lubricate the full system.",
    details: [
      "Frayed and snapped cable replacement",
      "Steel and nylon roller replacement",
      "Bent track straightening or replacement",
      "Full system lubrication and adjustment",
    ],
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/7b321566-8af4-4e22-9f9a-f711b3a3471e_compressed_goldencoastdoors_1768510539_3810865073620124759_77481360146.webp",
    tags: ["Cables", "Rollers", "Tracks"],
  },
  {
    code: "06",
    title: "Preventive Maintenance",
    summary:
      "Annual tune-ups extend the life of your door and opener. We inspect, lubricate, and test everything — and catch problems before they become expensive.",
    details: [
      "Full door inspection and lubrication",
      "Balance and alignment check",
      "Safety sensor testing and adjustment",
      "Opener performance and force adjustment",
    ],
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/594eb329-0ed0-4eab-9362-aec1a0ca2833_compressed_goldencoastdoors_1785687731_3954944474500942419_77481360146.webp",
    tags: ["Annual", "Safety Test", "Tune-Up"],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-crest-cream">
      <JsonLd data={buildServiceListSchema(services)} />
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Services"
          title={
            <>
              Complete garage door
              <br />
              <span className="text-crest-lime">service you can trust.</span>
            </>
          }
          description="From new door installs to emergency spring replacements, we handle every garage door need for homeowners across Fairfield and the Bay Area."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Services" },
          ]}
          meta={[
            { label: "Services offered", value: "6" },
            { label: "Same-Day Available", value: "Yes" },
            { label: "Free Estimates", value: "Always" },
            { label: "Licensed & Insured", value: "Yes" },
          ]}
        />

        {/* Service detail rows */}
        <section className="bg-crest-cream py-16 md:py-20">
          <div className="px-6 md:px-12 space-y-10">
            {services.map((s, i) => (
              <FadeUp key={s.code} y={40}>
                <article
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 bg-white rounded-xl overflow-hidden border border-black/5"
                >
                  <div
                    className={`lg:col-span-5 h-64 lg:h-auto min-h-[320px] ${
                      i % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="lg:col-span-7 p-7 md:p-10">
                    <div className="flex items-center gap-3 text-crest-deep/60 text-xs font-semibold tracking-widest">
                      <span>{s.code}</span>
                      <span className="w-6 h-px bg-crest-deep/30" />
                      <span>SERVICE</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl text-crest-deep mt-3 leading-tight">
                      <SlideUpLine as="div">{s.title}</SlideUpLine>
                    </h2>
                    <p className="text-crest-deep/75 text-base mt-3 leading-relaxed">
                      {s.summary}
                    </p>

                    <Stagger className="mt-6 space-y-2.5" stagger={0.06}>
                      {s.details.map((m) => (
                        <StaggerItem
                          key={m}
                          className="flex items-start gap-3 text-sm text-crest-deep/80"
                        >
                          <span className="w-5 h-5 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep shrink-0 mt-0.5">
                            <i className="ri-check-line text-xs"></i>
                          </span>
                          {m}
                        </StaggerItem>
                      ))}
                    </Stagger>

                    <div className="mt-7 pt-5 border-t border-black/5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {s.tags.map((t) => (
                          <span
                            key={t}
                            className="text-xs px-3 py-1 rounded-full bg-crest-cream text-crest-deep/80 border border-black/5 whitespace-nowrap"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                      {s.link && (
                        <Link
                          to={s.link.to}
                          className="inline-flex items-center gap-2 text-crest-deep font-semibold text-sm cursor-pointer whitespace-nowrap hover:text-crest-lime"
                        >
                          {s.link.label}
                          <i className="ri-arrow-right-up-line"></i>
                        </Link>
                      )}
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 text-crest-deep font-semibold text-sm cursor-pointer whitespace-nowrap hover:text-crest-lime"
                      >
                        Request this service
                        <i className="ri-arrow-right-up-line"></i>
                      </Link>
                    </div>
                    </div>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-crest-deep py-14 border-t border-white/5">
          <FadeUp>
            <div className="px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl md:text-3xl text-white">
                  Not sure what your door needs?
                </h3>
                <p className="text-white/65 mt-2 max-w-2xl">
                  Call or text us. We will ask a few questions and let you know
                  exactly what is going on before anything is booked.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:7074190434"
                  className="inline-flex items-center gap-2 bg-crest-lime text-crest-deep px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-limeSoft transition-colors"
                >
                  <i className="ri-phone-fill"></i>
                  (707) 419-0434
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-white/10 transition-colors"
                >
                  Free Estimate
                  <i className="ri-arrow-right-up-line"></i>
                </Link>
              </div>
            </div>
          </FadeUp>
        </section>
      </main>
      <Footer />
    </div>
  );
}