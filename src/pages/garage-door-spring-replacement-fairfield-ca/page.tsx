import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import { Link } from "react-router-dom";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildFaqSchema } from "@/components/seo/schemas";

const springPhoto =
  "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/add64b14-d417-45c3-971e-b470527d07cc_compressed_IMG_2307.webp";

const signs = [
  {
    title: "A loud bang from the garage",
    body: "A torsion spring breaking is one of the loudest sounds a house makes — most people describe it as a gunshot or a heavy door slamming. It usually happens when the door is closed and nobody is near it.",
    icon: "ri-alarm-warning-line",
  },
  {
    title: "The door won't lift, or only a few inches",
    body: "The opener may run and the door may twitch a little, then stop. With no spring helping, the opener is trying to lift a dead weight it was never built to move.",
    icon: "ri-arrow-up-down-line",
  },
  {
    title: "A visible gap in the spring above the door",
    body: "Look at the horizontal shaft above the door. On a torsion system a broken spring shows a clear split — often a gap of a few inches between the two halves of the coil.",
    icon: "ri-eye-line",
  },
  {
    title: "The door feels extremely heavy",
    body: "Lift the door by hand from the closed position. A healthy door comes up with modest effort. If it feels like dead weight and won't stay up, the spring is no longer counterbalancing it.",
    icon: "ri-hand-heart-line",
  },
  {
    title: "The opener strains or stops",
    body: "Grinding, humming without movement, or repeatedly stopping and reversing are all signs the opener is fighting a door that no longer balances.",
    icon: "ri-settings-3-line",
  },
];

const visitSteps = [
  {
    title: "Diagnose the spring system",
    body: "We confirm what actually failed — the spring, a cable, the door's balance, or something the opener is doing — rather than assuming from the symptom.",
  },
  {
    title: "Give you a clear upfront quote",
    body: "You get the price and the parts in plain language before anything is ordered or removed. No pressure, no work started without your go-ahead.",
  },
  {
    title: "Replace the springs",
    body: "New high-cycle springs rated for 15,000+ open/close cycles, matched to your door's weight and size — not a generic spring that happens to fit.",
  },
  {
    title: "Inspect cables and rollers while it's open",
    body: "With the door up and the tension off, we check cables for fraying, rollers for flat spots, and hardware for anything working loose.",
  },
  {
    title: "Rebalance the door",
    body: "The door is adjusted so it lifts and lowers evenly and holds position mid-travel. An unbalanced door wears out its new springs and its opener.",
  },
  {
    title: "Test the opener and safety sensors",
    body: "We run the door several times, test the safety reverse, check the photo-eyes, and walk you through it before we leave.",
  },
];

const faqs = [
  {
    q: "How do I know if my torsion spring is broken?",
    a: "The most reliable sign is a visible gap in the coil on the shaft above your door — a broken torsion spring separates into two halves. That is usually confirmed by a loud bang from the garage at some point, a door that will not lift, and a door that suddenly feels extremely heavy by hand. If the door lifts a few inches and stops, or the opener runs without moving it, stop using the door and have it looked at.",
  },
  {
    q: "How long do garage door springs last?",
    a: "The high-cycle springs we install are rated for 15,000+ open/close cycles. How long that lasts in years depends entirely on daily use: a household that runs the door four times a day gets far more years out of the same spring than one that runs it a dozen times a day. Extension springs on older doors are typically rated lower and often fail sooner.",
  },
  {
    q: "Can I use my door while a spring is broken?",
    a: "No. Running a door with a broken spring puts the whole load on the opener, which can burn out the motor or strip its gears — turning a spring replacement into an opener replacement too. It is also a safety risk, because the door can come down hard and fast. Leave it closed and call us.",
  },
  {
    q: "Do you offer same-day spring replacement?",
    a: "Yes, when availability allows. Broken springs are treated as a priority because a door that won't open can leave a car trapped or a house unsecured. Call or text (707) 419-0434 and we will tell you our soonest opening right away.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Garage Door Spring Replacement",
  serviceType: "Garage door spring replacement",
  description:
    "Torsion and extension garage door spring replacement in Fairfield, CA, using high-cycle springs rated for 15,000+ open/close cycles, with a full door balance check after replacement.",
  url: "https://goldencoastdoors.com/garage-door-spring-replacement-fairfield-ca",
  provider: {
    "@type": "HomeAndConstructionBusiness",
    name: "Golden Coast Doors",
    telephone: "+1-707-419-0434",
    email: "gcdestimates@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Fairfield",
      addressRegion: "CA",
      postalCode: "94533",
      addressCountry: "US",
    },
  },
  areaServed: [
    { "@type": "City", name: "Fairfield" },
    { "@type": "City", name: "Vacaville" },
    { "@type": "City", name: "Napa" },
    { "@type": "City", name: "Vallejo" },
    { "@type": "City", name: "Benicia" },
    { "@type": "City", name: "Sonoma" },
    { "@type": "City", name: "Sacramento" },
  ],
};

export default function SpringReplacementServicePage() {
  return (
    <div className="bg-crest-cream">
      <JsonLd data={serviceSchema} />
      <JsonLd data={buildFaqSchema(faqs)} />

      <Navbar />
      <main>
        <PageHeader
          eyebrow="Spring Service"
          title={
            <>
              Garage Door Spring Replacement{" "}
              <br />
              <span className="text-crest-lime">in Fairfield, CA</span>
            </>
          }
          description="Torsion and extension springs replaced with high-cycle parts, the door rebalanced, and the opener tested before we leave."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Services", to: "/services" },
            { label: "Spring Replacement" },
          ]}
          meta={[
            { label: "Spring rating", value: "15,000+" },
            { label: "Same-day service", value: "When available" },
            { label: "Free estimates", value: "Always" },
            { label: "Licensed & insured", value: "Yes" },
          ]}
        />

        {/* Direct answer */}
        <section className="bg-crest-cream py-16 md:py-20">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8">
                <FadeUp>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-crest-deep/55 uppercase">
                    <span className="w-6 h-px bg-crest-deep/35" /> The short answer
                  </span>
                </FadeUp>
                <FadeUp delay={0.08}>
                  <p className="text-crest-deep text-lg md:text-2xl leading-relaxed mt-5">
                    Golden Coast Doors replaces torsion and extension garage door springs for
                    homeowners in Fairfield and the surrounding Bay Area. We fit high-cycle springs
                    rated for 15,000+ open/close cycles, rebalance the door after every
                    replacement, and offer same-day emergency service when it is available.
                    Estimates are free, the work is licensed and insured, and every job starts with
                    a clear quote before anything is touched.
                  </p>
                </FadeUp>
                <FadeUp delay={0.16}>
                  <p className="text-crest-deep/70 text-base leading-relaxed mt-5 max-w-3xl">
                    If your door came down with a bang and won't lift, call or text us and describe
                    what you are seeing. We will tell you what we think it is and when we can get
                    out.
                  </p>
                </FadeUp>
              </div>

              <div className="lg:col-span-4">
                <FadeUp delay={0.12}>
                  <div className="bg-crest-deep rounded-xl p-6 md:p-7">
                    <div className="flex items-center gap-2 text-crest-lime text-xs font-semibold tracking-widest uppercase">
                      <i className="ri-flashlight-line"></i>
                      Broken spring?
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed mt-3">
                      Stop running the door. Describe the symptom and we will give you the soonest
                      available time.
                    </p>
                    <a
                      href="tel:7074190434"
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-crest-lime text-crest-deep px-6 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-limeSoft transition-colors"
                    >
                      <i className="ri-phone-fill"></i>
                      Call (707) 419-0434
                    </a>
                    <Link
                      to="/contact"
                      className="mt-3 inline-flex w-full items-center justify-center gap-2 border border-white/25 text-white px-6 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-white/10 transition-colors"
                    >
                      Free Estimate
                      <i className="ri-arrow-right-up-line"></i>
                    </Link>
                    <div className="mt-5 pt-4 border-t border-white/10 text-xs text-white/55 leading-relaxed">
                      Fairfield, CA 94533 · Serving Vacaville, Napa, Vallejo, Benicia, Sonoma,
                      Sacramento and the Bay Area.
                    </div>
                  </div>
                </FadeUp>
              </div>
            </div>
          </div>
        </section>

        {/* Signs */}
        <section className="bg-white py-16 md:py-20 border-y border-black/5">
          <div className="px-6 md:px-12">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-crest-deep/55 uppercase">
                <span className="w-6 h-px bg-crest-deep/35" /> Symptoms
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-crest-deep leading-tight mt-4 max-w-3xl">
                Signs your spring has broken
              </h2>
              <p className="text-crest-deep/70 text-base leading-relaxed mt-4 max-w-2xl">
                Springs rarely fail quietly. These are the things homeowners in Fairfield describe
                to us when they call.
              </p>
            </FadeUp>

            <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10" stagger={0.07}>
              {signs.map((s) => (
                <StaggerItem key={s.title} className="h-full">
                  <div className="h-full bg-crest-cream border border-black/5 rounded-lg p-6">
                    <span className="w-11 h-11 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime">
                      <i className={`${s.icon} text-xl`}></i>
                    </span>
                    <h3 className="font-display text-lg md:text-xl text-crest-deep mt-4 leading-snug">
                      {s.title}
                    </h3>
                    <p className="text-crest-deep/70 text-sm leading-relaxed mt-2">{s.body}</p>
                  </div>
                </StaggerItem>
              ))}
              <StaggerItem className="h-full">
                <div className="h-full bg-crest-lime rounded-lg p-6 flex flex-col justify-between">
                  <div>
                    <span className="w-11 h-11 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime">
                      <i className="ri-phone-line text-xl"></i>
                    </span>
                    <h3 className="font-display text-lg md:text-xl text-crest-deep mt-4 leading-snug">
                      Not sure which one it is?
                    </h3>
                    <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">
                      Call or text and describe the sound and what the door does. We can usually
                      narrow it down before we arrive.
                    </p>
                  </div>
                  <a
                    href="tel:7074190434"
                    className="mt-5 inline-flex items-center gap-2 text-crest-deep font-semibold text-sm cursor-pointer whitespace-nowrap"
                  >
                    (707) 419-0434
                    <i className="ri-arrow-right-up-line"></i>
                  </a>
                </div>
              </StaggerItem>
            </Stagger>
          </div>
        </section>

        {/* Torsion vs extension */}
        <section className="bg-crest-cream py-16 md:py-20">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7">
                <FadeUp>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-crest-deep/55 uppercase">
                    <span className="w-6 h-px bg-crest-deep/35" /> Two systems
                  </span>
                  <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-crest-deep leading-tight mt-4">
                    Torsion vs. extension springs
                  </h2>
                  <p className="text-crest-deep/70 text-base leading-relaxed mt-4">
                    Most homeowners have never looked at their springs, so here is the quick way to
                    tell which system is on your door. We replace both.
                  </p>
                </FadeUp>

                <div className="mt-8 space-y-5">
                  <FadeUp>
                    <div className="bg-white border border-black/5 rounded-lg p-6">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime text-xs font-semibold">
                          01
                        </span>
                        <h3 className="font-display text-xl md:text-2xl text-crest-deep">
                          Torsion springs
                        </h3>
                      </div>
                      <p className="text-crest-deep/75 text-sm md:text-base leading-relaxed mt-3">
                        Look straight up, inside the garage, above the door. If you see a metal shaft
                        running across the width of the opening with one or two tightly coiled springs
                        mounted on it, you have a torsion system. These springs work by twisting, and
                        they mount at the top of the opening — usually with a winding cone at each
                        end and a center bearing plate in the middle.
                      </p>
                      <p className="text-crest-deep/75 text-sm md:text-base leading-relaxed mt-3">
                        Torsion systems are standard on most modern doors and handle heavier doors
                        more smoothly than extension springs, which is why most new doors in this
                        area use them.
                      </p>
                    </div>
                  </FadeUp>

                  <FadeUp delay={0.06}>
                    <div className="bg-white border border-black/5 rounded-lg p-6">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime text-xs font-semibold">
                          02
                        </span>
                        <h3 className="font-display text-xl md:text-2xl text-crest-deep">
                          Extension springs
                        </h3>
                      </div>
                      <p className="text-crest-deep/75 text-sm md:text-base leading-relaxed mt-3">
                        Look along the two horizontal tracks that carry the door up, on either side.
                        If springs run alongside those tracks — long coils that stretch as the door
                        closes — that is an extension system. They are common on older doors, and
                        there are usually two of them, one per side.
                      </p>
                      <p className="text-crest-deep/75 text-sm md:text-base leading-relaxed mt-3">
                        Extension springs stretch rather than twist, and when one lets go it tends to
                        be more violent, which is why safety cables through the spring are important.
                        If yours do not have them, that is worth mentioning when you call.
                      </p>
                    </div>
                  </FadeUp>

                  <FadeUp delay={0.12}>
                    <div className="bg-white border-l-4 border-crest-lime rounded-lg p-5">
                      <p className="text-crest-deep/80 text-sm leading-relaxed">
                        <strong className="text-crest-deep">We replace both systems.</strong> Torsion
                        and extension spring replacement are both part of our regular work, along
                        with spring system conversions when a door's original setup has reached the
                        end of its life.
                      </p>
                    </div>
                  </FadeUp>
                </div>
              </div>

              <div className="lg:col-span-5">
                <FadeUp delay={0.1}>
                  <div className="rounded-xl overflow-hidden border border-black/5 bg-white">
                    <img
                      src={springPhoto}
                      alt="Torsion spring system being converted on a garage door during a spring replacement job in Napa, CA"
                      title="Garage Door Spring Replacement Fairfield CA — Golden Coast Doors"
                      className="w-full h-72 md:h-96 object-cover object-center"
                    />
                    <div className="p-5">
                      <p className="text-crest-deep/70 text-sm leading-relaxed">
                        A spring system conversion we completed in Napa, CA — the door upgraded to a
                        high-cycle assembly and rebalanced the same day.
                      </p>
                      <Link
                        to="/projects"
                        className="mt-3 inline-flex items-center gap-2 text-crest-deep font-semibold text-sm cursor-pointer whitespace-nowrap hover:text-crest-lime transition-colors"
                      >
                        See more of our work
                        <i className="ri-arrow-right-up-line"></i>
                      </Link>
                    </div>
                  </div>
                </FadeUp>
              </div>
            </div>
          </div>
        </section>

        {/* What the visit includes */}
        <section className="bg-white py-16 md:py-20 border-y border-black/5">
          <div className="px-6 md:px-12">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-crest-deep/55 uppercase">
                <span className="w-6 h-px bg-crest-deep/35" /> On the job
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-crest-deep leading-tight mt-4 max-w-3xl">
                What our spring replacement visit includes
              </h2>
              <p className="text-crest-deep/70 text-base leading-relaxed mt-4 max-w-2xl">
                A spring swap is only part of the job. The rest is making sure the new spring is not
                fighting something else on the door.
              </p>
            </FadeUp>

            <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10" stagger={0.06}>
              {visitSteps.map((s, i) => (
                <StaggerItem key={s.title} className="h-full">
                  <div className="h-full bg-crest-cream border border-black/5 rounded-lg p-6 flex flex-col">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-3xl text-crest-lime leading-none">
                        0{i + 1}
                      </span>
                      <h3 className="font-display text-lg text-crest-deep leading-snug">
                        {s.title}
                      </h3>
                    </div>
                    <p className="text-crest-deep/70 text-sm leading-relaxed mt-3">{s.body}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* DIY warning + one or both */}
        <section className="bg-crest-cream py-16 md:py-20">
          <div className="px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6">
              <FadeUp>
                <div className="bg-crest-deep rounded-xl p-7 md:p-9 h-full">
                  <span className="inline-flex items-center gap-2 text-crest-lime text-xs font-semibold tracking-[0.22em] uppercase">
                    <i className="ri-error-warning-line"></i> Safety
                  </span>
                  <h2 className="font-display text-2xl md:text-3xl text-white leading-tight mt-4">
                    Why spring work is not a DIY job
                  </h2>
                  <p className="text-white/70 text-sm md:text-base leading-relaxed mt-4">
                    A garage door spring holds the entire weight of the door under constant tension.
                    On a torsion system that tension is wound into the spring with steel winding
                    bars, and the spring stays loaded even when the door is closed. On an extension
                    system the spring is stretched tight along the track.
                  </p>
                  <p className="text-white/70 text-sm md:text-base leading-relaxed mt-3">
                    There is no way to release that tension by hand safely. A winding bar that slips,
                    a spring that lets go while it is being adjusted, or a door that drops when the
                    tension is removed can cause serious injury — and the tools to do it correctly
                    are not something most homeowners have. It is also a job where getting it
                    slightly wrong puts the door out of balance and leads to cables and openers
                    failing later.
                  </p>
                  <p className="text-white/70 text-sm md:text-base leading-relaxed mt-3">
                    We recommend having a technician handle it. That is not upselling — it is the
                    one part of a garage door we would not work on ourselves without the right
                    tools and the training.
                  </p>
                  <a
                    href="tel:7074190434"
                    className="mt-6 inline-flex items-center gap-2 bg-crest-lime text-crest-deep px-6 py-3 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-limeSoft transition-colors"
                  >
                    <i className="ri-phone-fill"></i>
                    (707) 419-0434
                  </a>
                </div>
              </FadeUp>
            </div>

            <div className="lg:col-span-6">
              <FadeUp delay={0.08}>
                <div className="bg-white border border-black/5 rounded-xl p-7 md:p-9 h-full">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-crest-deep/55 uppercase">
                    <span className="w-6 h-px bg-crest-deep/35" /> Honest guidance
                  </span>
                  <h2 className="font-display text-2xl md:text-3xl text-crest-deep leading-tight mt-4">
                    Should you replace one spring or both?
                  </h2>
                  <p className="text-crest-deep/70 text-sm md:text-base leading-relaxed mt-4">
                    It depends on the springs you already have, and we will tell you which case
                    you are in rather than defaulting to the bigger job.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div className="bg-crest-cream border border-black/5 rounded-lg p-5">
                      <h3 className="font-display text-base md:text-lg text-crest-deep">
                        When both make sense
                      </h3>
                      <p className="text-crest-deep/70 text-sm leading-relaxed mt-2">
                        If both springs were installed at the same time and one has just failed, the
                        other has lived exactly the same life and is usually close behind. Replacing
                        both at once costs a little more now but usually saves a second service call
                        in the near future — and it keeps the door balanced, because two springs of
                        different ages put uneven load on the door.
                      </p>
                    </div>
                    <div className="bg-crest-cream border border-black/5 rounded-lg p-5">
                      <h3 className="font-display text-base md:text-lg text-crest-deep">
                        When one is reasonable
                      </h3>
                      <p className="text-crest-deep/70 text-sm leading-relaxed mt-2">
                        If the other spring is clearly newer — it was replaced recently, or it is
                        visibly different in condition — replacing just the failed one can make
                        sense. We will show you what we are seeing and let you decide.
                      </p>
                    </div>
                  </div>

                  <p className="text-crest-deep/60 text-sm leading-relaxed mt-4">
                    Either way, this is a recommendation your technician will explain on site, with
                    the door in front of them.
                  </p>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* Cost */}
        <section className="bg-white py-16 md:py-20 border-y border-black/5">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5">
                <FadeUp>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-crest-deep/55 uppercase">
                    <span className="w-6 h-px bg-crest-deep/35" /> Cost
                  </span>
                  <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-crest-deep leading-tight mt-4">
                    What spring replacement costs
                  </h2>
                  <p className="text-crest-deep/70 text-base leading-relaxed mt-4">
                    For most Fairfield homes, a broken torsion spring lands between $200 and $400
                    installed. The final price depends on your door type, the parts needed, and
                    whether it is an emergency call.
                  </p>
                </FadeUp>
              </div>

              <div className="lg:col-span-7">
                <FadeUp delay={0.1}>
                  <div className="bg-crest-cream border border-black/5 rounded-xl p-7 md:p-9">
                    <div className="flex flex-col sm:flex-row sm:items-end gap-3">
                      <div className="font-display text-5xl md:text-6xl text-crest-deep leading-none">
                        $200–$400
                      </div>
                      <div className="text-crest-deep/60 text-sm pb-1">
                        typical installed price · most Fairfield homes
                      </div>
                    </div>

                    <div className="mt-7 space-y-3 border-t border-black/5 pt-6">
                      {[
                        ["Door type", "A heavier or larger door needs different springs than a light single-car door."],
                        ["Parts needed", "Springs, plus cables, rollers or bearings if the inspection turns something up."],
                        ["Emergency call", "Same-day and after-hours work is priced differently from a scheduled visit."],
                      ].map(([label, body]) => (
                        <div key={label} className="flex items-start gap-3">
                          <span className="w-5 h-5 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep shrink-0 mt-0.5">
                            <i className="ri-check-line text-xs"></i>
                          </span>
                          <p className="text-crest-deep/75 text-sm leading-relaxed">
                            <strong className="text-crest-deep">{label}:</strong> {body}
                          </p>
                        </div>
                      ))}
                    </div>

                    <p className="text-crest-deep/60 text-sm leading-relaxed mt-6">
                      You always get a clear quote before work begins — and if the door needs
                      something else, we explain it and let you decide.
                    </p>

                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                      <Link
                        to="/contact"
                        className="inline-flex items-center justify-center gap-2 bg-crest-deep text-crest-lime px-6 py-3 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-deep/90 transition-colors"
                      >
                        Get a Free Estimate
                        <i className="ri-arrow-right-up-line"></i>
                      </Link>
                      <a
                        href="tel:7074190434"
                        className="inline-flex items-center justify-center gap-2 border border-crest-deep/25 text-crest-deep px-6 py-3 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-deep hover:text-crest-lime hover:border-crest-deep transition-colors"
                      >
                        <i className="ri-phone-fill"></i>
                        (707) 419-0434
                      </a>
                    </div>
                  </div>
                </FadeUp>
              </div>
            </div>
          </div>
        </section>

        {/* Service area */}
        <section className="bg-crest-cream py-16 md:py-20">
          <div className="px-6 md:px-12">
            <FadeUp>
              <h2 className="font-display text-3xl md:text-4xl text-crest-deep leading-tight">
                Spring replacement across Fairfield and the Bay Area
              </h2>
              <p className="text-crest-deep/70 text-base leading-relaxed mt-4 max-w-3xl">
                Golden Coast Doors is a licensed and insured, family-owned garage door company based
                in Fairfield, California. Alongside spring replacement we handle{" "}
                <Link
                  to="/services"
                  className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                >
                  garage door repair
                </Link>
                , new door installation, opener installation and repair, cable and roller service,
                and annual preventive maintenance.
              </p>
            </FadeUp>

            <Stagger className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-8" stagger={0.05}>
              {[
                "Fairfield, CA",
                "Vacaville, CA",
                "Napa, CA",
                "Vallejo, CA",
                "Benicia, CA",
                "Sonoma, CA",
                "Sacramento, CA",
                "Bay Area",
              ].map((city) => (
                <StaggerItem key={city}>
                  <div className="flex items-center gap-2 bg-white border border-black/5 rounded-lg px-4 py-3">
                    <i className="ri-map-pin-line text-crest-lime"></i>
                    <span className="text-crest-deep/80 text-sm whitespace-nowrap">{city}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-16 md:py-20 border-y border-black/5">
          <div className="px-6 md:px-12">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-crest-deep/55 uppercase">
                <span className="w-6 h-px bg-crest-deep/35" /> Questions
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-crest-deep leading-tight mt-4">
                Spring replacement questions
              </h2>
            </FadeUp>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-8">
              {faqs.map((f) => (
                <FadeUp key={f.q}>
                  <div className="h-full bg-crest-cream border border-black/5 rounded-lg p-6">
                    <h3 className="font-display text-base md:text-lg text-crest-deep leading-snug">
                      {f.q}
                    </h3>
                    <p className="text-crest-deep/75 text-sm leading-relaxed mt-2">{f.a}</p>
                  </div>
                </FadeUp>
              ))}
            </div>

            <FadeUp delay={0.08}>
              <p className="text-crest-deep/60 text-sm mt-6">
                More answers on our{" "}
                <Link
                  to="/faq"
                  className="text-crest-deep font-semibold underline underline-offset-2 hover:text-crest-lime"
                >
                  frequently asked questions
                </Link>{" "}
                page.
              </p>
            </FadeUp>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-crest-deep py-16 md:py-20">
          <div className="px-6 md:px-12">
            <FadeUp>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-2xl">
                  <h2 className="font-display text-3xl md:text-4xl text-white leading-tight">
                    Get a free estimate on your{" "}
                    <span className="text-crest-lime">spring replacement.</span>
                  </h2>
                  <p className="text-white/65 mt-3">
                    Tell us what the door is doing and we will give you an honest answer on what it
                    needs — with a clear price before any work starts.
                  </p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-5 text-sm text-white/70">
                    <a
                      href="tel:7074190434"
                      className="inline-flex items-center gap-2 cursor-pointer hover:text-crest-lime"
                    >
                      <i className="ri-phone-fill text-crest-lime"></i>
                      (707) 419-0434
                    </a>
                    <a
                      href="mailto:gcdestimates@gmail.com"
                      className="inline-flex items-center gap-2 cursor-pointer hover:text-crest-lime"
                    >
                      <i className="ri-mail-fill text-crest-lime"></i>
                      gcdestimates@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-crest-lime text-crest-deep px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-crest-limeSoft transition-colors"
                  >
                    Get a Free Estimate
                    <i className="ri-arrow-right-up-line"></i>
                  </Link>
                  <a
                    href="tel:7074190434"
                    className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-white/10 transition-colors"
                  >
                    <i className="ri-phone-fill"></i>
                    Call Now
                  </a>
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