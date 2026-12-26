import { useState } from "react";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildWebPageSchema } from "@/components/seo/schemas";

const categories = ["All", "Modern", "Traditional", "Repairs"];

const projects = [
  {
    title: "Broken Springs",
    category: "Repairs",
    location: "Fairfield, CA",
    year: "2025",
    summary: "A snapped torsion spring is one of the most common garage door failures we see. The tell-tale symptoms are a loud bang from the garage, a door that suddenly feels back-breakingly heavy, a visible gap in the spring coil above the door, and a door that won't open or stays stuck partway. We replaced both springs, rebalanced the door, and had it running smoothly the same day.",
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/dcb0183c-da98-4545-9f63-81d732f53098_compressed_goldencoastdoors_1785687731_3954944495313201492_77481360146.webp",
  },
  {
    title: "Skyline Flush",
    category: "Modern",
    location: "Walnut Creek, CA",
    year: "2025",
    summary: "A sleek Skyline flush door with clean horizontal lines installed on a modern two-car garage. The minimal slab design instantly refreshed the home's curb appeal while keeping operation smooth and whisper-quiet.",
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/9512ae81-9f09-4d67-ba8d-ff53acfe3f87_compressed_goldencoastdoors_1760120105_3740481005712204798_77481360146.webp",
  },
  {
    title: "New Lift Master openers",
    category: "Modern",
    location: "Walnut Creek, CA",
    year: "2025",
    summary: "whisper-quiet LiftMaster belt-drive motor with MyQ smart connectivity lets the homeowner open and monitor the door from a smartphone, and has a built-in battery backup.",
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/a3e910e6-c9d3-4610-8ad7-516f42912fd0_compressed_goldencoastdoors_1760120104_3740481005334751696_77481360146.webp",
  },
  {
    title: "Spring System Conversion",
    category: "Repairs",
    location: "Napa, CA",
    year: "2025",
    summary: "Complete spring system conversion — upgraded from a worn torsion spring setup to a high-cycle system. Door back in action the same day with a full balance tune-up.",
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/add64b14-d417-45c3-971e-b470527d07cc_compressed_IMG_2307.webp",
  },
  {
    title: "Skyline Flush",
    category: "Modern",
    location: "Sonoma, CA",
    year: "2025",
    summary: "A Skyline flush door finished in warm Almond with frosted window panels, installed on a new-build home in Sonoma. The frosted glass adds privacy and a soft, modern look, while a fresh LiftMaster opener keeps it running smooth and quiet.",
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/7b321566-8af4-4e22-9f9a-f711b3a3471e_compressed_goldencoastdoors_1768510539_3810865073620124759_77481360146.webp",
  },
  {
    title: "Door Off Track",
    category: "Repairs",
    location: "Stockton, CA",
    year: "2025",
    summary: "This door had slipped off its track after months of fighting the owner. The vertical track was visibly bent, the rollers were worn and grinding, and the door was hanging crooked and off balance every time it moved. We straightened and replaced the bent track, installed a fresh set of rollers, rebalanced the door and finished it off with a new LiftMaster belt drive unit — smooth and quiet in a single visit.",
    image:
      "https://public.readdy.ai/ai/img_res/edited_cef6b6d2f1655d41f039a85a4c8a1c5e_136ef70d.jpg",
  },
  {
    title: "Long Panel Raised",
    category: "Traditional",
    location: "Fairfield, CA",
    year: "2025",
    summary: "A classic raised-panel steel door finished with long panels that give the wide two-car opening a clean, balanced look. The taller panel sections suit the home's traditional curb appeal and add depth without feeling busy. We set it up on a smooth-operating system with a fully balanced torsion assembly, so it lifts light and quiet every single time.",
    image:
      "https://public.readdy.ai/ai/img_res/edited_1fb343d48331e3ec38b85b9b255c2bb9_136ef70d.jpg",
  },
];

export default function ProjectsPage() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="bg-crest-cream">
      <JsonLd
        data={buildWebPageSchema({
          type: "CollectionPage",
          name: "Garage Door Project Gallery",
          description:
            "Real garage door installations, spring replacements and repairs completed by Golden Coast Doors across Fairfield and the Bay Area.",
          path: "/projects",
        })}
      />
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Project gallery"
          title={
            <>
              Doors we&apos;ve installed.
              <br />
              <span className="text-crest-lime">Work we&apos;re proud of.</span>
            </>
          }
          description="Real jobs on real homes across Fairfield and the Bay Area. Every project in this gallery is one we completed ourselves — no stock photos."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Projects" },
          ]}
        />

        {/* Filter & project list */}
        <section className="bg-crest-cream py-14 md:py-20" data-product-shop>
          <div className="px-6 md:px-12">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
              <FadeUp>
                <h2 className="font-display text-3xl md:text-4xl text-crest-deep leading-tight max-w-xl">
                  Filter by type
                </h2>
                <p className="text-crest-deep/65 mt-2 text-sm">
                  {filtered.length} of {projects.length} projects.
                </p>
              </FadeUp>
              <FadeUp delay={0.1}>
                <div className="flex flex-wrap gap-2 p-1 bg-white rounded-full border border-black/5 self-start md:self-end relative">
                  {categories.map((c) => (
                    <button
                      key={c}
                      onClick={() => setActive(c)}
                      className={`relative px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active === c
                          ? "text-crest-lime"
                          : "text-crest-deep/70 hover:text-crest-deep"
                      }`}
                    >
                      {active === c && (
                        <motion.span
                          layoutId="proj-page-pill"
                          className="absolute inset-0 bg-crest-deep rounded-full"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">{c}</span>
                    </button>
                  ))}
                </div>
              </FadeUp>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filtered.map((p, idx) => (
                  <motion.article
                    key={`${p.title}-${idx}`}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20, scale: 0.97 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                    className="bg-white rounded-xl overflow-hidden border border-black/5 hover:border-crest-lime/60 transition-colors group cursor-pointer"
                    data-product-shop
                  >
                    <div className="h-64 overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="bg-crest-lime text-crest-deep text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                          {p.category}
                        </span>
                        <span className="text-xs text-crest-deep/60 font-medium">{p.year}</span>
                        <span className="text-crest-deep/30">·</span>
                        <span className="text-xs text-crest-deep/60 inline-flex items-center gap-1">
                          <i className="ri-map-pin-line"></i>
                          {p.location}
                        </span>
                      </div>
                      <h3 className="font-display text-xl md:text-2xl text-crest-deep leading-tight">
                        {p.title}
                      </h3>
                      <p className="text-crest-deep/70 mt-2 text-sm leading-relaxed">
                        {p.summary}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-crest-cream py-16 md:py-20">
          <div className="px-6 md:px-12">
            <FadeUp>
              <div className="bg-crest-deep rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <h3 className="font-display text-3xl md:text-4xl text-crest-lime leading-tight">
                    Want a door like these on your home?
                  </h3>
                  <p className="text-white/65 mt-3">
                    Get a free estimate from our team. We will help you find the
                    perfect door for your home and budget.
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
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}