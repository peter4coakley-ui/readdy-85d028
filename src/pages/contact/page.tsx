import { useState, type FormEvent } from "react";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildLocalBusinessSchema } from "@/components/seo/schemas";

const serviceOptions = [
  "New Door Installation",
  "Garage Door Repair",
  "Opener Installation / Repair",
  "Spring Replacement",
  "Cable & Roller Service",
  "Preventive Maintenance",
  "Emergency Service",
];

const quickActions = [
  { icon: "ri-phone-line", title: "Call or Text", value: "(707) 419-0434", href: "tel:7074190434" },
  { icon: "ri-mail-send-line", title: "Email Us", value: "gcdestimates@gmail.com", href: "mailto:gcdestimates@gmail.com" },
  { icon: "ri-instagram-line", title: "Instagram", value: "@goldencoastdoors", href: "https://www.instagram.com/goldencoastdoors/" },
  { icon: "ri-map-pin-line", title: "Based In", value: "Fairfield, CA 94533", href: "#contact-form" },
];

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [error, setError] = useState("");
  const [charCount, setCharCount] = useState(0);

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
      setCharCount(0);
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
      setCharCount(0);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again or call us directly.");
    }
  };

  return (
    <div className="bg-crest-cream">
      <JsonLd data={buildLocalBusinessSchema()} />
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Get in touch"
          title={
            <>
              Free estimates.
              <br />
              <span className="text-crest-lime">Same-day responses.</span>
            </>
          }
          description="Call us, text us, or fill out the form. We will get back to you the same day and help you figure out exactly what your door needs."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Contact" },
          ]}
        />

        {/* Quick action tiles */}
        <section className="bg-crest-cream pt-12 pb-4">
          <Stagger className="px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" stagger={0.08}>
            {quickActions.map((a) => (
              <StaggerItem key={a.title}>
                <a
                  href={a.href}
                  target={a.href.startsWith("http") ? "_blank" : undefined}
                  rel={a.href.startsWith("http") ? "noopener noreferrer nofollow" : undefined}
                  className="h-full bg-white border border-black/5 hover:border-crest-lime transition-colors rounded-lg p-5 flex items-start gap-4 cursor-pointer"
                >
                  <span className="w-11 h-11 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime shrink-0">
                    <i className={`${a.icon} text-xl`}></i>
                  </span>
                  <div>
                    <div className="text-xs text-crest-deep/55 uppercase tracking-wider">
                      {a.title}
                    </div>
                    <div className="font-display text-lg text-crest-deep mt-1">
                      {a.value}
                    </div>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        {/* Main form + info */}
        <section className="bg-crest-cream py-12 md:py-16" id="contact-form">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Form */}
              <FadeUp className="lg:col-span-8">
                <form
                  id="gcd-contact-page"
                  data-readdy-form
                  onSubmit={onSubmit}
                  className="bg-white rounded-xl p-6 md:p-10 border border-black/5"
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

                  <div className="flex items-center justify-between mb-7">
                    <h2 className="font-display text-2xl md:text-3xl text-crest-deep">
                      Request a Free Estimate
                    </h2>
                    <span className="hidden md:inline-flex items-center gap-2 text-xs text-crest-deep/60">
                      <span className="w-2 h-2 rounded-full bg-crest-lime animate-pulse" />
                      Avg reply: same day
                    </span>
                  </div>

                  {status === "success" ? (
                    <div className="flex flex-col items-center text-center py-12">
                      <span className="w-16 h-16 flex items-center justify-center rounded-full bg-crest-lime text-crest-deep mb-5">
                        <i className="ri-check-line text-3xl"></i>
                      </span>
                      <h3 className="font-display text-3xl text-crest-deep">
                        Request received — thank you!
                      </h3>
                      <p className="text-crest-deep/70 mt-3 max-w-md">
                        We will reach out same day. For urgent repairs, call
                        or text us directly at (707) 419-0434.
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
                            placeholder="Fairfield, Vacaville, Napa…"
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

                      <div className="mt-5">
                        <label className="text-xs font-semibold text-crest-deep/70 uppercase tracking-wider">
                          Tell us about your door
                        </label>
                        <textarea
                          name="message"
                          maxLength={500}
                          rows={4}
                          onChange={(e) => setCharCount(e.target.value.length)}
                          placeholder="Door size, brand, issue description, preferred timing…"
                          className="mt-2 w-full bg-crest-cream border border-transparent focus:border-crest-deep rounded-md px-4 py-3 text-sm text-crest-deep outline-none placeholder:text-crest-deep/40 resize-none"
                        />
                        <div className="text-xs text-crest-deep/50 mt-1 flex justify-between">
                          <span>Max 500 characters.</span>
                          <span>{charCount}/500</span>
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

              {/* Side info */}
              <Stagger className="lg:col-span-4 space-y-5" stagger={0.1}>
                <StaggerItem className="bg-crest-deep rounded-xl p-6 text-white">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-lime text-crest-deep">
                      <i className="ri-home-smile-line text-xl"></i>
                    </span>
                    <h3 className="font-display text-xl text-crest-lime">
                      Service Area
                    </h3>
                  </div>
                  <div className="mt-4 space-y-1 text-sm text-white/75">
                    {["Fairfield", "Vacaville", "Napa", "Vallejo", "Benicia", "Suisun City"].map((c) => (
                      <div key={c} className="flex items-center gap-2">
                        <i className="ri-map-pin-line text-crest-lime text-xs"></i>
                        {c}, CA
                      </div>
                    ))}
                  </div>
                </StaggerItem>

                <StaggerItem className="bg-crest-lime rounded-xl p-6 text-crest-deep">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 flex items-center justify-center rounded-md bg-crest-deep text-crest-lime">
                      <i className="ri-alarm-warning-line text-xl"></i>
                    </span>
                    <h3 className="font-display text-xl">Emergency Service</h3>
                  </div>
                  <p className="text-crest-deep/80 text-sm mt-3 leading-relaxed">
                    Broken spring? Door off the track? We prioritize emergency
                    calls and aim to respond the same day.
                  </p>
                  <a
                    href="tel:7074190434"
                    className="mt-4 inline-flex items-center gap-2 bg-crest-deep text-crest-lime px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-phone-fill"></i>
                    (707) 419-0434
                  </a>
                </StaggerItem>
              </Stagger>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="bg-white py-16 md:py-20 border-t border-black/5">
          <div className="px-6 md:px-12">
            <FadeUp className="max-w-2xl mb-8">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crest-deep/60 uppercase">
                <span className="w-6 h-px bg-crest-deep/40" /> Location
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-crest-deep leading-tight mt-5">
                Based in Fairfield, CA.
              </h2>
              <p className="text-crest-deep/70 mt-4">
                We serve Fairfield and the surrounding areas throughout
                Solano and Napa counties.
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div className="rounded-xl overflow-hidden border border-black/5 h-[420px]">
                <iframe
                  title="Fairfield CA service area map"
                  src="https://www.google.com/maps?q=Fairfield,+CA+94533&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </FadeUp>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}