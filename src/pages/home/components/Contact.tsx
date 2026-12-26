import { useState, type FormEvent } from "react";
import { SlideUpLine, FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";

const serviceOptions = [
  "New Door Installation",
  "Garage Door Repair",
  "Opener Installation / Repair",
  "Spring Replacement",
  "Cable & Roller Service",
  "Preventive Maintenance",
  "Emergency Service",
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot check
    const hp = (data.get("website_alt") as string) || "";
    if (hp.trim()) {
      setStatus("success");
      form.reset();
      return;
    }

    const message = (data.get("message") as string) || "";
    if (message.length > 500) {
      setError("Please keep your message under 500 characters.");
      return;
    }

    const body = new URLSearchParams();
    data.forEach((value, key) => {
      if (key === "website_alt") return;
      if (typeof value === "string") body.append(key, value);
    });

    try {
      setStatus("loading");
      const res = await fetch(
        "https://readdy.ai/api/form/da2faeaamq5jpe1hrsb0",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: body.toString(),
        }
      );
      const responseText = await res.text();
      let parsed: { code?: string; meta?: { message?: string; detail?: string } } | null = null;
      try {
        parsed = JSON.parse(responseText);
      } catch {
        /* ignore */
      }
      const serverMsg = parsed?.meta?.message || parsed?.meta?.detail || responseText;
      if (!res.ok || (parsed?.code && parsed.code !== "OK")) {
        throw new Error(serverMsg || "submit failed");
      }
      if (serverMsg && serverMsg.toLowerCase().includes("spam")) {
        throw new Error(serverMsg);
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again or call us directly.");
    }
  };

  return (
    <section id="contact" className="bg-crest-deep py-20 md:py-28 relative overflow-hidden">
      <div className="px-6 md:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-lime uppercase">
                <span className="w-6 h-px bg-crest-lime/60" /> Get in touch
              </span>
            </FadeUp>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-tight mt-5">
              <SlideUpLine as="div">Ready for a new</SlideUpLine>
              <SlideUpLine as="div" delay={0.08}>door or need a</SlideUpLine>
              <SlideUpLine as="div" delay={0.16} className="text-crest-lime">
                repair today?
              </SlideUpLine>
            </h2>
            <FadeUp delay={0.25}>
              <p className="text-white/70 text-base md:text-lg leading-relaxed mt-6 max-w-md">
                Get a free estimate with no pressure. Fill out the form and we
                will get back to you same day.
              </p>
            </FadeUp>

            <Stagger className="mt-10 space-y-5" stagger={0.08}>
              <StaggerItem className="flex items-start gap-4">
                <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-lime text-crest-deep shrink-0">
                  <i className="ri-phone-line text-lg"></i>
                </span>
                <div>
                  <div className="text-white font-semibold">Call or Text</div>
                  <a
                    href="tel:7074190434"
                    className="text-white/65 hover:text-crest-lime text-sm cursor-pointer"
                  >
                    (707) 419-0434
                  </a>
                </div>
              </StaggerItem>
              <StaggerItem className="flex items-start gap-4">
                <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-lime text-crest-deep shrink-0">
                  <i className="ri-mail-line text-lg"></i>
                </span>
                <div>
                  <div className="text-white font-semibold">Email</div>
                  <a
                    href="mailto:gcdestimates@gmail.com"
                    className="text-white/65 hover:text-crest-lime text-sm cursor-pointer"
                  >
                    gcdestimates@gmail.com
                  </a>
                </div>
              </StaggerItem>
              <StaggerItem className="flex items-start gap-4">
                <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-lime text-crest-deep shrink-0">
                  <i className="ri-map-pin-line text-lg"></i>
                </span>
                <div>
                  <div className="text-white font-semibold">Service Area</div>
                  <div className="text-white/65 text-sm leading-relaxed">
                    Fairfield, CA &amp; surrounding Bay Area<br />
                    Vacaville · Napa · Vallejo · Benicia
                  </div>
                </div>
              </StaggerItem>
              <StaggerItem className="flex items-start gap-4">
                <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-lime text-crest-deep shrink-0">
                  <i className="ri-instagram-line text-lg"></i>
                </span>
                <div>
                  <div className="text-white font-semibold">Instagram</div>
                  <a
                    href="https://www.instagram.com/goldencoastdoors/"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-white/65 hover:text-crest-lime text-sm cursor-pointer"
                  >
                    @goldencoastdoors
                  </a>
                </div>
              </StaggerItem>
            </Stagger>
          </div>

          <FadeUp delay={0.15} className="lg:col-span-7">
            <form
              id="gcd-contact"
              data-readdy-form
              onSubmit={onSubmit}
              className="bg-white rounded-lg p-6 md:p-10 border border-white/10"
            >
              {/* Honeypot */}
              <div aria-hidden="true" className="gcd-hp-field">
                <input
                  type="text"
                  name="website_alt"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  readOnly
                />
              </div>

              {status === "success" ? (
                <div className="flex flex-col items-center text-center py-10">
                  <span className="w-16 h-16 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep mb-5">
                    <i className="ri-check-line text-3xl"></i>
                  </span>
                  <h3 className="font-display text-3xl text-crest-deep">
                    We got your request!
                  </h3>
                  <p className="text-crest-deep/70 mt-3 max-w-md">
                    We will be in touch same day. For urgent repairs, call or
                    text us directly at (707) 419-0434.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 inline-flex items-center gap-2 bg-crest-deep text-crest-lime px-6 py-3 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                        Your name *
                      </label>
                      <input
                        required
                        name="name"
                        type="text"
                        placeholder="Jane Smith"
                        className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none placeholder:text-crest-deep/40"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                        Email *
                      </label>
                      <input
                        required
                        name="email"
                        type="email"
                        placeholder="jane@email.com"
                        className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none placeholder:text-crest-deep/40"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                        Phone
                      </label>
                      <input
                        name="phone"
                        type="tel"
                        placeholder="(555) 123-4567"
                        className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none placeholder:text-crest-deep/40"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                        City
                      </label>
                      <input
                        name="location"
                        type="text"
                        placeholder="Fairfield, Vacaville…"
                        className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none placeholder:text-crest-deep/40"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                        Service needed *
                      </label>
                      <select
                        required
                        name="service"
                        defaultValue=""
                        className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none appearance-none cursor-pointer"
                      >
                        <option value="" disabled>
                          Choose a service…
                        </option>
                        {serviceOptions.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                      Tell us about your door
                    </label>
                    <textarea
                      name="message"
                      maxLength={500}
                      rows={4}
                      placeholder="Door size, current issue, door style preference…"
                      className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none placeholder:text-crest-deep/40 resize-none"
                    />
                    <div className="text-xs text-crest-deep/50 mt-1">
                      Max 500 characters.
                    </div>
                  </div>

                  {error && (
                    <div className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-4 py-3">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="mt-6 w-full md:w-auto inline-flex items-center justify-center gap-2 bg-crest-lime text-crest-deep px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-crest-limeSoft transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
                  >
                    {status === "loading" ? (
                      <>
                        <i className="ri-loader-4-line animate-spin"></i>
                        Sending…
                      </>
                    ) : (
                      <>
                        Request Free Estimate
                        <i className="ri-arrow-right-up-line"></i>
                      </>
                    )}
                  </button>
                </>
              )}
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}