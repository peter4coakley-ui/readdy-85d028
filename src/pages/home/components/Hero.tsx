import { Link } from "react-router-dom";
import { SlideUpLine, FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";

const stats = [
  { value: "Licensed", label: "& Insured" },
  { value: "Fairfield", label: "California" },
  { value: "Free", label: "Estimates" },
  { value: "Same-Day", label: "Service" },
];

const heroImage =
  "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/dcb0183c-da98-4545-9f63-81d732f53098_compressed_goldencoastdoors_1785687731_3954944495313201492_77481360146.webp";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden min-h-screen lg:h-screen lg:min-h-[760px] flex flex-col"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Modern white garage door installation on a beautiful California home"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 flex-1 min-h-0 px-6 md:px-12 pt-24 md:pt-28 pb-6">
        <div className="h-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 flex flex-col justify-between min-h-0">
            {/* Top meta line */}
            <div className="flex items-center gap-3 text-white/60 text-[11px] md:text-xs tracking-[0.22em] uppercase font-mono mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-crest-lime animate-pulse"></span>
              <span>Serving Fairfield &amp; the Bay Area</span>
              <span className="hidden md:inline text-white/30">·</span>
              <span className="hidden md:inline">Licensed · Insured · Trusted</span>
            </div>

            {/* Title */}
            <h1
              className="font-display text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[80px] leading-[0.98] tracking-tight font-medium"
              style={{ textShadow: "0 0 40px rgba(0,0,0,0.55)" }}
            >
              <SlideUpLine as="div" delay={0.1}>Garage doors</SlideUpLine>
              <SlideUpLine as="div" delay={0.25} className="text-crest-lime">built to work.</SlideUpLine>
              <SlideUpLine as="div" delay={0.4}>Built to last.</SlideUpLine>
            </h1>

            <div className="flex-1 min-h-[24px]" />

            {/* Bottom block */}
            <div className="space-y-5">
              <FadeUp delay={0.55}>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-crest-lime text-crest-deep hover:bg-crest-limeSoft transition-colors px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap"
                  >
                    Get Free Estimate
                    <i className="ri-arrow-right-up-line"></i>
                  </Link>
                  <a
                    href="tel:7074190434"
                    className="inline-flex items-center gap-2 border border-white/40 text-white hover:bg-white/10 transition-colors px-7 py-3.5 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-phone-line"></i>
                    (707) 419-0434
                  </a>
                </div>
              </FadeUp>

              <Stagger
                stagger={0.07}
                delay={0.6}
                className="grid grid-cols-2 xl:grid-cols-4 gap-3"
              >
                {stats.map((s) => (
                  <StaggerItem
                    key={s.label}
                    className="bg-white/95 backdrop-blur-sm rounded-md px-4 py-3.5 flex items-center gap-3"
                  >
                    <div className="font-display text-xl md:text-2xl font-semibold text-crest-deep leading-none">
                      {s.value}
                    </div>
                    <div className="text-crest-deep text-[11px] md:text-xs font-medium leading-tight">
                      {s.label}
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>

          {/* RIGHT COLUMN — subtle trust block */}
          <FadeUp
            delay={0.35}
            className="hidden lg:flex lg:col-span-5 relative lg:min-h-0 items-end justify-end"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-5 md:p-6 max-w-sm">
              <div className="flex items-center gap-2 text-crest-lime mb-3">
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
                <i className="ri-star-fill text-sm"></i>
              </div>
              <p className="text-white text-sm leading-relaxed">
                &ldquo;No shortcuts, just quality work. Every install is backed
                by our commitment to doing it right the first time.&rdquo;
              </p>
              <div className="text-white/70 text-xs mt-3">
                — Golden Coast Doors
              </div>
            </div>
          </FadeUp>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative z-10 border-t border-white/10 bg-black/60 backdrop-blur-sm overflow-hidden shrink-0">
        <div className="flex animate-marquee whitespace-nowrap py-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-8 px-8 shrink-0">
              <span className="text-white text-base md:text-lg font-display">
                No shortcuts, just quality work
              </span>
              <span className="w-6 h-6 flex items-center justify-center text-crest-lime">
                <i className="ri-home-smile-line text-lg"></i>
              </span>
              <span className="text-white text-base md:text-lg font-display">
                Built on quality, driven by trust
              </span>
              <span className="w-6 h-6 flex items-center justify-center text-crest-lime">
                <i className="ri-home-smile-line text-lg"></i>
              </span>
              <span className="text-white text-base md:text-lg font-display">
                Free estimates on every job
              </span>
              <span className="w-6 h-6 flex items-center justify-center text-crest-lime">
                <i className="ri-home-smile-line text-lg"></i>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}