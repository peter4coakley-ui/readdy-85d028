import { SlideUpLine, FadeUp, Stagger, StaggerItem, ScaleIn } from "@/pages/_shared/anim";

const highlights = [
  {
    icon: "ri-shield-check-line",
    title: "Licensed & Insured",
    desc: "Full coverage and proper licensing on every job. Your property is protected from start to finish.",
  },
  {
    icon: "ri-tools-line",
    title: "Quality Parts Guaranteed",
    desc: "We use name-brand springs, openers, and hardware built to last — not cheap imports that fail in a year.",
  },
  {
    icon: "ri-time-line",
    title: "Same-Day Repairs",
    desc: "Stuck with a broken spring or a door off-track? We prioritize emergency calls and aim to fix it today.",
  },
];

const workerImage =
  "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/594eb329-0ed0-4eab-9362-aec1a0ca2833_compressed_goldencoastdoors_1785687731_3954944474500942419_77481360146.webp";

const teamShirtImage =
  "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/7b321566-8af4-4e22-9f9a-f711b3a3471e_compressed_goldencoastdoors_1768510539_3810865073620124759_77481360146.webp";

export default function About() {
  return (
    <section id="about" className="bg-crest-cream py-20 md:py-28">
      <div className="px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                <span className="w-6 h-px bg-crest-deep/40" /> About us
              </span>
            </FadeUp>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-crest-deep leading-tight mt-5">
              <SlideUpLine as="div">A local crew</SlideUpLine>
              <SlideUpLine as="div" delay={0.1}>
                built on <span className="text-crest-lime">quality</span>,
              </SlideUpLine>
              <SlideUpLine as="div" delay={0.2}>driven by trust.</SlideUpLine>
            </h2>

            <ScaleIn className="mt-8 rounded-lg overflow-hidden" delay={0.2}>
              <img
                src={workerImage}
                alt="Golden Coast Doors technician installing a garage door opener"
                className="w-full h-72 md:h-80 object-cover object-center"
              />
            </ScaleIn>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <FadeUp delay={0.1}>
              <p className="text-crest-deep/80 text-lg md:text-xl leading-relaxed">
                Golden Coast Doors is a licensed and insured garage door company
                serving Fairfield and the surrounding Bay Area. We install, repair,
                and maintain residential garage doors with a focus on lasting quality
                and honest service.
              </p>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="text-crest-deep/70 text-base md:text-lg leading-relaxed mt-5">
                From spring replacements to full custom installations, we treat
                every home like it is our own. No shortcuts, no upselling what you
                do not need — just straightforward work done right the first time.
              </p>
            </FadeUp>

            <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10" stagger={0.1}>
              {highlights.map((h) => (
                <StaggerItem
                  key={h.title}
                  className="bg-white rounded-lg p-5 border border-black/5 hover:border-crest-lime/60 transition-colors"
                >
                  <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-lime text-crest-deep">
                    <i className={`${h.icon} text-lg`}></i>
                  </span>
                  <h3 className="font-display text-lg text-crest-deep mt-4">
                    {h.title}
                  </h3>
                  <p className="text-sm text-crest-deep/70 mt-2 leading-relaxed">
                    {h.desc}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>

            <FadeUp delay={0.2} className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="/projects"
                className="inline-flex items-center gap-2 bg-crest-deep text-crest-lime hover:bg-crest-bg transition-colors px-6 py-3 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap"
              >
                See our work
                <i className="ri-arrow-right-up-line"></i>
              </a>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  <div
                    className="w-9 h-9 rounded-full border-2 border-crest-cream bg-cover bg-center"
                    style={{ backgroundImage: `url(${teamShirtImage})` }}
                  />
                </div>
                <div className="text-sm text-crest-deep">
                  <div className="font-semibold">Family-owned &amp; operated</div>
                  <div className="text-crest-deep/60 text-xs">
                    Fairfield, California
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}