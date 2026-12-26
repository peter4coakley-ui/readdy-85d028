import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { SlideUpLine, FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";

const steps = [
  {
    code: "01",
    title: "Free Estimate",
    desc: "Call or fill out our form. We will ask a few questions about your door size, style preference, and any issues you are experiencing, then give you a clear, upfront price.",
    duration: "Same day",
  },
  {
    code: "02",
    title: "Choose Your Door",
    desc: "Pick from modern full-view, classic raised panel, carriage house, or custom wood designs. We help you match your home&apos;s style and your budget.",
    duration: "1–3 days standard · 4–8 weeks custom",
  },
  {
    code: "03",
    title: "Expert Installation",
    desc: "Our crew arrives on time, removes the old door, installs the new one with precision, and programs your opener and remotes before we leave.",
    duration: "Same day",
  },
  {
    code: "04",
    title: "Final Walkthrough",
    desc: "We test every function, show you how everything works, and make sure you are 100% satisfied. Your warranty and service info are emailed to you immediately.",
    duration: "30 min",
  },
];

export default function Process() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % steps.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section id="process" className="bg-white py-20 md:py-28">
      <div className="px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                <span className="w-6 h-px bg-crest-deep/40" /> How we work
              </span>
            </FadeUp>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-crest-deep leading-tight mt-5">
              <SlideUpLine as="div">Simple, honest,</SlideUpLine>
              <SlideUpLine as="div" delay={0.16}>
                <span className="text-crest-lime">predictable</span> service.
              </SlideUpLine>
            </h2>
          </div>
          <FadeUp delay={0.2} className="lg:col-span-7 lg:pt-6 text-crest-deep/70 text-base md:text-lg leading-relaxed">
            We have streamlined garage door service into four clear steps.
            You will always know what is happening, what it costs, and when
            we are showing up — no jargon, no hidden fees, no surprises.
          </FadeUp>
        </div>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Stagger className="space-y-4" stagger={0.08}>
            {steps.map((s, i) => {
              const isActive = i === activeIdx;
              return (
                <StaggerItem key={s.code}>
                  <motion.div
                    onMouseEnter={() => setActiveIdx(i)}
                    animate={{
                      backgroundColor: isActive
                        ? "rgb(250, 248, 243)"
                        : "rgba(255,255,255,0)",
                      borderColor: isActive
                        ? "rgb(229, 168, 18)"
                        : "rgba(0,0,0,0.05)",
                    }}
                    transition={{ duration: 0.35 }}
                    className="relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center py-6 md:py-7 px-4 md:px-6 rounded-lg border cursor-pointer overflow-hidden"
                  >
                    <motion.div
                      animate={{
                        color: isActive
                          ? "rgb(28,28,28)"
                          : "rgba(45,45,45,0.5)",
                      }}
                      transition={{ duration: 0.3 }}
                      className="md:col-span-1 font-display text-3xl md:text-4xl"
                    >
                      {s.code}
                    </motion.div>
                    <div className="md:col-span-3">
                      <h3 className="font-display text-2xl md:text-3xl text-crest-deep">
                        {s.title}
                      </h3>
                    </div>
                    <div className="md:col-span-5 text-crest-deep/70 text-sm md:text-base leading-relaxed">
                      {s.desc}
                    </div>
                    <div className="md:col-span-3 flex items-center md:justify-end gap-2 text-xs md:text-sm font-semibold text-crest-deep">
                      <span className="w-3 h-3 shrink-0 rounded-full bg-crest-lime" />
                      <span className="md:text-right leading-snug">{s.duration}</span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-transparent">
                      <motion.div
                        key={`prog-${i}-${activeIdx}-${paused}`}
                        initial={{ width: "0%" }}
                        animate={{
                          width: isActive && !paused ? "100%" : "0%",
                        }}
                        transition={{
                          duration: isActive && !paused ? 4 : 0.3,
                          ease: "linear",
                        }}
                        className="h-full bg-crest-lime"
                      />
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}