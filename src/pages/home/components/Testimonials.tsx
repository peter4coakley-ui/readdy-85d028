import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SlideUpLine, FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";

const reviews = [
  {
    quote:
      "Golden Coast Doors replaced our broken springs and had the door back in action the same day. The tech showed up on time, explained everything clearly, and left the garage cleaner than he found it. Outstanding work.",
    name: "Maria T.",
    role: "Homeowner · Fairfield, CA",
    rating: 5,
  },
  {
    quote:
      "We needed a full new door on our home and the whole process was effortless. They helped us choose the right style, installed it fast, and the quality is incredible. Highly recommend Golden Coast Doors.",
    name: "David R.",
    role: "Homeowner · Vacaville, CA",
    rating: 5,
  },
  {
    quote:
      "Spring system conversion done right. Our door went from barely working to absolutely smooth. Built to work, built to last — that is exactly what we got. Will be calling them for all future garage work.",
    name: "James K.",
    role: "Homeowner · Napa, CA",
    rating: 5,
  },
];

const openerImage =
  "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/a3e910e6-c9d3-4610-8ad7-516f42912fd0_compressed_goldencoastdoors_1760120104_3740481005334751696_77481360146.webp";

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  const r = reviews[idx];

  return (
    <section className="bg-crest-deep py-20 md:py-28 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-15"
      >
        <img
          src={openerImage}
          alt="Garage door installation background"
          className="w-full h-full object-cover object-center"
        />
      </div>
      <div
        className="relative px-6 md:px-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-lime uppercase">
                <span className="w-6 h-px bg-crest-lime/60" /> Happy homeowners
              </span>
            </FadeUp>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-tight mt-5">
              <SlideUpLine as="div">Results that</SlideUpLine>
              <SlideUpLine as="div" delay={0.1} className="text-crest-lime">
                speak for us.
              </SlideUpLine>
            </h2>
            <FadeUp delay={0.2}>
              <p className="text-white/75 text-base md:text-lg leading-relaxed mt-6 max-w-md">
                Every job we complete is a referral waiting to happen. Our
                customers talk — and we are proud of what they say.
              </p>
            </FadeUp>

            <FadeUp delay={0.3} className="flex items-center gap-3 mt-10">
              <button
                onClick={() => setIdx((i) => (i - 1 + reviews.length) % reviews.length)}
                className="w-12 h-12 flex items-center justify-center rounded-full border border-white/30 text-white hover:bg-crest-lime hover:text-crest-deep hover:border-crest-lime transition-colors cursor-pointer"
                aria-label="Previous review"
              >
                <i className="ri-arrow-left-line text-lg"></i>
              </button>
              <button
                onClick={() => setIdx((i) => (i + 1) % reviews.length)}
                className="w-12 h-12 flex items-center justify-center rounded-full border border-white/30 text-white hover:bg-crest-lime hover:text-crest-deep hover:border-crest-lime transition-colors cursor-pointer"
                aria-label="Next review"
              >
                <i className="ri-arrow-right-line text-lg"></i>
              </button>
              <div className="ml-4 text-white/70 text-sm">
                <span className="text-crest-lime font-semibold">
                  {String(idx + 1).padStart(2, "0")}
                </span>{" "}
                / {String(reviews.length).padStart(2, "0")}
              </div>
            </FadeUp>

            <div className="flex items-center gap-2 mt-6">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className="relative h-1 flex-1 max-w-[60px] bg-white/15 rounded-full overflow-hidden cursor-pointer"
                  aria-label={`Go to review ${i + 1}`}
                >
                  <motion.span
                    key={`bar-${i}-${idx}`}
                    initial={{ width: i < idx ? "100%" : "0%" }}
                    animate={{
                      width: i === idx ? "100%" : i < idx ? "100%" : "0%",
                    }}
                    transition={{ duration: 0.3, ease: "linear" }}
                    className="absolute inset-y-0 left-0 bg-crest-lime"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <FadeUp delay={0.15}>
              <div className="bg-crest-bg/40 backdrop-blur rounded-lg border border-white/10 p-8 md:p-12 relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                  >
                    <div className="flex items-center gap-1 text-crest-lime mb-6">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <i key={i} className="ri-star-fill text-lg"></i>
                      ))}
                    </div>
                    <p className="font-display text-2xl md:text-3xl text-white leading-snug">
                      &ldquo;{r.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-4 mt-8 pt-8 border-t border-white/10">
                      <div className="w-12 h-12 rounded-full bg-crest-lime/20 flex items-center justify-center text-crest-lime">
                        <i className="ri-user-smile-line text-2xl"></i>
                      </div>
                      <div>
                        <div className="text-white font-semibold">{r.name}</div>
                        <div className="text-white/70 text-sm">{r.role}</div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </FadeUp>
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-white/10">
          <FadeUp>
            <p className="text-white/60 text-xs uppercase tracking-[0.2em] mb-6 text-center">
              Our promise on every job
            </p>
          </FadeUp>
          <Stagger
            className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4"
            stagger={0.06}
          >
            {["Licensed & Insured", "Free Estimates", "Same-Day Repairs", "Quality Parts", "Honest Pricing"].map((l) => (
              <StaggerItem key={l}>
                <span className="font-display text-xl md:text-2xl text-white/50 hover:text-crest-lime transition-colors cursor-pointer">
                  {l}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}