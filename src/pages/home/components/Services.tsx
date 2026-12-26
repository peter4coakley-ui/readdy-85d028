import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { SlideUpLine, FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";

const services = [
  {
    code: "01",
    title: "New Door Installation",
    desc: "Full-service install of steel, aluminum, wood, and full-view glass doors. We measure, haul away the old door, and fine-tune the new one before we leave.",
    tags: ["Steel", "Glass", "Wood", "Custom"],
  },
  {
    code: "02",
    title: "Garage Door Repair",
    desc: "Off-track doors, broken panels, damaged sections, and weather seal replacement. We diagnose the real issue and fix it — not just patch it.",
    tags: ["Off-Track", "Panels", "Weather Seal"],
  },
  {
    code: "03",
    title: "Opener Installation & Repair",
    desc: "Smart Wi-Fi openers, chain drive, belt drive, and jackshaft systems. We program remotes, keypad entry, and smartphone connectivity.",
    tags: ["Wi-Fi", "Belt Drive", "Smart"],
  },
  {
    code: "04",
    title: "Spring Replacement",
    desc: "Torsion and extension spring replacement with high-cycle springs rated for 15,000+ open/close cycles. We balance the door and test everything twice.",
    tags: ["Torsion", "Extension", "High-Cycle"],
  },
  {
    code: "05",
    title: "Cable & Roller Service",
    desc: "Frayed cables, snapped cables, worn rollers, and bent tracks. We replace with heavy-duty hardware and lubricate the full system.",
    tags: ["Cables", "Rollers", "Tracks"],
  },
  {
    code: "06",
    title: "Preventive Maintenance",
    desc: "Annual tune-ups that extend the life of your door and opener. Includes inspection, lubrication, balance check, and safety sensor testing.",
    tags: ["Tune-Up", "Safety Test", "Lube"],
  },
];

export default function Services() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered) return;
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % services.length);
    }, 4000);
    return () => clearInterval(id);
  }, [hovered]);

  return (
    <section id="services" className="bg-crest-deep py-20 md:py-28">
      <div className="px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-lime uppercase">
                <span className="w-6 h-px bg-crest-lime/60" /> What we do
              </span>
            </FadeUp>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-tight mt-5">
              <SlideUpLine as="div">Complete garage</SlideUpLine>
              <SlideUpLine as="div" delay={0.12} className="text-crest-lime">
                door service.
              </SlideUpLine>
            </h2>
          </div>
        </div>

        <Stagger
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          stagger={0.08}
        >
          {services.map((s, i) => {
            const isActive = i === activeIdx;
            return (
              <StaggerItem key={s.code}>
                <motion.div
                  onMouseEnter={() => {
                    setHovered(true);
                    setActiveIdx(i);
                  }}
                  onMouseLeave={() => setHovered(false)}
                  animate={{
                    backgroundColor: isActive
                      ? "rgb(229, 168, 18)"
                      : "rgba(28, 28, 28, 0.4)",
                    borderColor: isActive
                      ? "rgb(229, 168, 18)"
                      : "rgba(255,255,255,0.1)",
                  }}
                  transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                  className="group border rounded-lg p-7 cursor-pointer h-full"
                >
                  <div className="flex items-start justify-between">
                    <motion.span
                      animate={{
                        color: isActive
                          ? "rgb(28, 28, 28)"
                          : "rgb(229, 168, 18)",
                      }}
                      transition={{ duration: 0.3 }}
                      className="font-display text-xs font-semibold tracking-widest"
                    >
                      {s.code}
                    </motion.span>
                    <motion.span
                      animate={{
                        borderColor: isActive
                          ? "rgba(28,28,28,0.4)"
                          : "rgba(255,255,255,0.2)",
                        color: isActive
                          ? "rgb(28, 28, 28)"
                          : "rgb(255,255,255)",
                      }}
                      transition={{ duration: 0.3 }}
                      className="w-9 h-9 flex items-center justify-center rounded-full border"
                    >
                      <i className="ri-arrow-right-up-line text-lg"></i>
                    </motion.span>
                  </div>
                  <motion.h3
                    animate={{
                      color: isActive
                        ? "rgb(28, 28, 28)"
                        : "rgb(255, 255, 255)",
                    }}
                    transition={{ duration: 0.3 }}
                    className="font-display text-2xl md:text-[26px] mt-12 leading-tight"
                  >
                    {s.title}
                  </motion.h3>
                  <motion.p
                    animate={{
                      color: isActive
                        ? "rgba(28,28,28,0.8)"
                        : "rgba(255,255,255,0.7)",
                    }}
                    transition={{ duration: 0.3 }}
                    className="text-sm mt-3 leading-relaxed"
                  >
                    {s.desc}
                  </motion.p>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {s.tags.map((t) => (
                      <motion.span
                        key={t}
                        animate={{
                          borderColor: isActive
                            ? "rgba(28,28,28,0.3)"
                            : "rgba(255,255,255,0.15)",
                          color: isActive
                            ? "rgba(28,28,28,0.8)"
                            : "rgba(255,255,255,0.8)",
                        }}
                        transition={{ duration: 0.3 }}
                        className="text-xs px-3 py-1 rounded-full border whitespace-nowrap"
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                  <div className="mt-5 h-0.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      key={`${isActive}-${activeIdx}-${hovered}`}
                      initial={{ width: "0%" }}
                      animate={{ width: isActive && !hovered ? "100%" : "0%" }}
                      transition={{
                        duration: isActive && !hovered ? 4 : 0.3,
                        ease: "linear",
                      }}
                      className="h-full bg-crest-deep/40"
                    />
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}