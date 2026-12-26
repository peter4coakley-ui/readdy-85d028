import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SlideUpLine, FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";

const categories = ["All", "Modern", "Traditional", "Repairs"];

const projects = [
  {
    title: "Broken Springs",
    category: "Repairs",
    location: "Fairfield, CA",
    year: "2025",
    size: "lg",
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/dcb0183c-da98-4545-9f63-81d732f53098_compressed_goldencoastdoors_1785687731_3954944495313201492_77481360146.webp",
  },
  {
    title: "Skyline Flush",
    category: "Modern",
    location: "Walnut Creek, CA",
    year: "2025",
    size: "sm",
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/9512ae81-9f09-4d67-ba8d-ff53acfe3f87_compressed_goldencoastdoors_1760120105_3740481005712204798_77481360146.webp",
  },
  {
    title: "New Lift Master openers",
    category: "Modern",
    location: "Walnut Creek, CA",
    year: "2025",
    size: "sm",
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/a3e910e6-c9d3-4610-8ad7-516f42912fd0_compressed_goldencoastdoors_1760120104_3740481005334751696_77481360146.webp",
  },
  {
    title: "Spring System Conversion",
    category: "Repairs",
    location: "Napa, CA",
    year: "2025",
    size: "sm",
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/add64b14-d417-45c3-971e-b470527d07cc_compressed_IMG_2307.webp",
  },
  {
    title: "Skyline Flush",
    category: "Modern",
    location: "Sonoma, CA",
    year: "2025",
    size: "lg",
    image:
      "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/7b321566-8af4-4e22-9f9a-f711b3a3471e_compressed_goldencoastdoors_1768510539_3810865073620124759_77481360146.webp",
  },
  {
    title: "Door Off Track",
    category: "Repairs",
    location: "Stockton, CA",
    year: "2025",
    size: "sm",
    image:
      "https://public.readdy.ai/ai/img_res/edited_cef6b6d2f1655d41f039a85a4c8a1c5e_136ef70d.jpg",
  },
  {
    title: "Long Panel Raised",
    category: "Traditional",
    location: "Fairfield, CA",
    year: "2025",
    size: "sm",
    image:
      "https://public.readdy.ai/ai/img_res/edited_1fb343d48331e3ec38b85b9b255c2bb9_136ef70d.jpg",
  },
];

export default function Projects() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="bg-crest-cream py-20 md:py-28" data-product-shop>
      <div className="px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                <span className="w-6 h-px bg-crest-deep/40" /> Selected work
              </span>
            </FadeUp>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-crest-deep leading-tight mt-5">
              <SlideUpLine as="div">
                Jobs we&apos;re <em className="not-italic text-crest-lime">proud</em>
              </SlideUpLine>
              <SlideUpLine as="div" delay={0.1}>to stand behind.</SlideUpLine>
            </h2>
          </div>
          <FadeUp delay={0.2}>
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
                      layoutId="proj-pill"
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

        <Stagger
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          stagger={0.08}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.article
                key={`${p.title}-${i}`}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                className={`group relative rounded-lg overflow-hidden cursor-pointer ${
                  p.size === "lg" && i % 4 === 0 ? "lg:col-span-2" : ""
                }`}
                data-product-shop
              >
                <div className="w-full h-[360px] md:h-[420px] transition-transform duration-700 group-hover:scale-105">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-crest-deep/85 via-crest-deep/10 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="bg-crest-lime text-crest-deep text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    {p.category}
                  </span>
                  <span className="bg-white/15 backdrop-blur text-white text-xs px-3 py-1 rounded-full whitespace-nowrap">
                    {p.year}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl text-white leading-tight">
                      {p.title}
                    </h3>
                    <div className="flex items-center gap-2 text-white/80 text-sm mt-1">
                      <i className="ri-map-pin-line"></i>
                      {p.location}
                    </div>
                  </div>
                  <span className="shrink-0 w-11 h-11 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep group-hover:rotate-45 transition-transform duration-300">
                    <i className="ri-arrow-right-up-line text-lg"></i>
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
          <StaggerItem className="hidden" />
        </Stagger>

        <FadeUp delay={0.1} className="mt-12 flex justify-center">
          <a
            href="/contact"
            className="inline-flex items-center gap-2 border border-crest-deep/30 text-crest-deep hover:bg-crest-deep hover:text-crest-lime hover:border-crest-deep transition-colors px-7 py-3.5 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap"
          >
            Discuss your project
            <i className="ri-arrow-right-up-line"></i>
          </a>
        </FadeUp>
      </div>
    </section>
  );
}