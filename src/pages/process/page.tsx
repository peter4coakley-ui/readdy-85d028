import { useEffect, useState } from "react";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildFaqSchema } from "@/components/seo/schemas";

const phases = [
  {
    code: "01",
    title: "Contact Us",
    duration: "Same day",
    deliverable: "Free estimate",
    desc: "Call, text, or fill out our online form. Tell us about your door — what it is doing, what you want, and where you are located. We will get back to you the same day.",
    activities: [
      "Call or text (707) 419-0434",
      "Fill out the free estimate form online",
      "Send photos if helpful — we can assess from images",
      "We confirm your appointment within hours",
    ],
  },
  {
    code: "02",
    title: "Choose Your Solution",
    duration: "1–2 days",
    deliverable: "Written quote",
    desc: "For installs, we help you pick the right door style, material, and opener. For repairs, we diagnose the issue and give you a clear upfront price with no surprises.",
    activities: [
      "Door style and material selection for new installs",
      "Honest diagnosis for repairs — only fix what is needed",
      "Written quote with full line-item pricing",
      "No hidden fees, no pressure to upgrade",
    ],
  },
  {
    code: "03",
    title: "Expert Installation or Repair",
    duration: "Same day",
    deliverable: "Completed job",
    desc: "Our technician arrives on time with the right parts and tools. We work efficiently, keep your garage clean, and do not leave until the door works perfectly.",
    activities: [
      "On-time arrival with parts in hand",
      "Professional, clean installation or repair",
      "Old door or parts removed and disposed",
      "Full system test before we pack up",
    ],
  },
  {
    code: "04",
    title: "Walkthrough & Warranty",
    duration: "30 min",
    deliverable: "Warranty documentation",
    desc: "Before we leave, we walk you through every feature of your new door or repaired system, test safety sensors, and make sure you are completely satisfied.",
    activities: [
      "Full demo of opener, remotes, and keypad",
      "Safety sensor and auto-reverse testing",
      "Written warranty information provided",
      "Direct contact for any follow-up questions",
    ],
  },
];

const faqs = [
  {
    q: "How fast can you respond to a broken spring?",
    a: "Springs are one of our most common service calls. We prioritize them and aim to respond the same day in most cases. Call or text (707) 419-0434 for fastest response.",
  },
  {
    q: "Do I need to be home during the service?",
    a: "For safety and satisfaction, we do prefer you to be present. We will walk you through everything we did and make sure you are happy before we leave.",
  },
  {
    q: "What brands of openers do you install?",
    a: "We primarily work with LiftMaster and Chamberlain — the most reliable brands in the industry. We also service and repair Genie, Craftsman, and other common brands.",
  },
  {
    q: "How long does a full door installation take?",
    a: "Most residential installations take 3–5 hours from arrival to completion. We remove the old door, install the new one, program the opener, and do a full walkthrough before we leave.",
  },
];

export default function ProcessPage() {
  const [activePhase, setActivePhase] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActivePhase((i) => (i + 1) % phases.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <div className="bg-crest-cream">
      <JsonLd data={buildFaqSchema(faqs)} />
      <Navbar />
      <main>
        <PageHeader
          eyebrow="How we work"
          title={
            <>
              Simple, honest,{" "}
              <span className="text-crest-lime">no surprises</span>.
            </>
          }
          description="Four clear steps from first call to final walkthrough. We keep every homeowner informed at every stage — no jargon, no hidden fees, no guesswork."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Process" },
          ]}
          meta={[
            { label: "Avg response time", value: "Same day" },
            { label: "Install time", value: "3–5 hrs" },
            { label: "Free Estimates", value: "Always" },
            { label: "Warranty", value: "Included" },
          ]}
        />

        {/* Vertical step process */}
        <section className="bg-crest-cream py-16 md:py-24">
          <div className="px-6 md:px-12">
            <div
              className="space-y-6"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {phases.map((p, idx) => {
                const isActive = idx === activePhase;
                return (
                  <FadeUp key={p.code} y={30}>
                    <motion.div
                      onMouseEnter={() => setActivePhase(idx)}
                      animate={{
                        borderColor: isActive
                          ? "rgb(229, 168, 18)"
                          : "rgba(0,0,0,0.05)",
                        backgroundColor: "rgb(255,255,255)",
                        boxShadow: isActive
                          ? "0 0 0 4px rgba(229, 168, 18, 0.18)"
                          : "0 0 0 0px rgba(0,0,0,0)",
                      }}
                      transition={{ duration: 0.4 }}
                      className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 rounded-xl border p-6 md:p-10"
                    >
                      <div className="lg:col-span-3 flex lg:flex-col items-start gap-5">
                        <motion.div
                          animate={{
                            color: isActive
                              ? "rgb(229, 168, 18)"
                              : "rgba(45,45,45,0.2)",
                          }}
                          transition={{ duration: 0.3 }}
                          className="font-display text-7xl md:text-8xl leading-none"
                        >
                          {p.code}
                        </motion.div>
                        <div>
                          <div className="text-xs text-crest-deep/55 uppercase tracking-wider">
                            Step {idx + 1}
                          </div>
                          <h3 className="font-display text-2xl text-crest-deep mt-1">
                            {p.title}
                          </h3>
                          <div className="flex items-center gap-2 mt-3 text-xs text-crest-deep/70">
                            <span className="w-2 h-2 rounded-full bg-crest-lime" />
                            <span className="font-semibold whitespace-nowrap">
                              {p.duration}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="lg:col-span-9 lg:border-l lg:border-black/5 lg:pl-10">
                        <p className="text-crest-deep/80 text-base md:text-lg leading-relaxed">
                          {p.desc}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">
                          {p.activities.map((a) => (
                            <div
                              key={a}
                              className="flex items-start gap-3 text-sm text-crest-deep/80"
                            >
                              <span className="w-5 h-5 flex items-center justify-center rounded-full bg-crest-cream text-crest-deep shrink-0 mt-0.5 border border-black/5">
                                <i className="ri-check-line text-xs"></i>
                              </span>
                              {a}
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 pt-4 border-t border-black/5 flex items-center gap-3 text-xs text-crest-deep">
                          <i className="ri-file-text-line text-crest-deep/60"></i>
                          <span className="uppercase tracking-wider text-crest-deep/55">
                            Deliverable
                          </span>
                          <span className="font-semibold">{p.deliverable}</span>
                        </div>
                      </div>
                      {/* progress bar */}
                      <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-transparent">
                        <motion.div
                          key={`pp-${idx}-${activePhase}-${paused}`}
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
                  </FadeUp>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-crest-cream py-20 md:py-24">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <FadeUp className="lg:col-span-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                  <span className="w-6 h-px bg-crest-deep/40" /> Common questions
                </span>
                <h2 className="font-display text-4xl text-crest-deep leading-tight mt-5">
                  Questions every homeowner asks.
                </h2>
              </FadeUp>
              <Stagger className="lg:col-span-8 space-y-4" stagger={0.08}>
                {faqs.map((f) => (
                  <StaggerItem key={f.q}>
                    <details
                      className="group bg-white rounded-lg border border-black/5 px-6 py-5 cursor-pointer"
                    >
                      <summary className="flex items-center justify-between gap-4 list-none cursor-pointer">
                        <h4 className="font-display text-lg text-crest-deep">
                          {f.q}
                        </h4>
                        <span className="w-8 h-8 flex items-center justify-center rounded-full bg-crest-cream text-crest-deep group-open:bg-crest-deep group-open:text-crest-lime transition-colors shrink-0">
                          <i className="ri-add-line group-open:hidden"></i>
                          <i className="ri-subtract-line hidden group-open:inline"></i>
                        </span>
                      </summary>
                      <p className="text-crest-deep/70 mt-4 leading-relaxed text-sm">
                        {f.a}
                      </p>
                    </details>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-white py-16 md:py-20 border-t border-black/5">
          <FadeUp>
            <div className="px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-3xl md:text-4xl text-crest-deep">
                  Ready to get started?
                </h3>
                <p className="text-crest-deep/70 mt-3 max-w-2xl">
                  It starts with a free estimate. Call, text, or fill out the
                  form and we will take it from there.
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
                  className="inline-flex items-center gap-2 bg-crest-deep text-crest-lime px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-bg transition-colors"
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