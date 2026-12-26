import { Link } from "react-router-dom";

const logoUrl =
  "https://storage.helloreaddy.io/project_files/f8542af7-a2d8-4429-82a9-781c1d44d567/4778ae0f-a0d4-49eb-967b-809ebca9e7de_compressed_562189456_17847831168576147_2405985881781640461_n.webp";

const cols = [
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Projects", to: "/projects" },
      { label: "Process", to: "/process" },
      { label: "Blog", to: "/blog" },
      { label: "FAQ", to: "/faq" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "New Installation", to: "/services" },
      { label: "Door Repair", to: "/services" },
      { label: "Opener Service", to: "/services" },
      { label: "Spring Replacement", to: "/garage-door-spring-replacement-fairfield-ca" },
    ],
  },
  {
    title: "Service Area",
    links: [
      { label: "Fairfield, CA", to: "/contact" },
      { label: "Vacaville, CA", to: "/contact" },
      { label: "Napa, CA", to: "/contact" },
      { label: "Vallejo, CA", to: "/contact" },
      { label: "Sonoma, CA", to: "/contact" },
      { label: "Sacramento, CA", to: "/contact" },
      { label: "Bay Area", to: "/contact" },
    ],
  },
];

const socials = [
  { icon: "ri-instagram-line", href: "https://www.instagram.com/goldencoastdoors/" },
  { icon: "ri-facebook-fill", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-crest-cream pt-20 pb-8 border-t border-black/5">
      <div className="px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-14">
          <div className="col-span-2 lg:col-span-5">
            <Link to="/" className="flex items-center gap-3 cursor-pointer">
              <img
                src={logoUrl}
                alt="Golden Coast Doors logo"
                className="h-10 w-auto"
              />
              <span className="font-display text-xl font-semibold text-crest-deep">
                Golden Coast Doors
              </span>
            </Link>
            <p className="text-crest-deep/70 text-base leading-relaxed mt-5 max-w-md">
              Licensed and insured garage door installation and repair serving
              Fairfield, CA and the surrounding Bay Area. Built on quality,
              driven by trust.
            </p>

            <div className="flex items-center gap-2 mt-4">
              <a
                href="tel:7074190434"
                className="inline-flex items-center gap-2 text-crest-deep font-semibold text-sm cursor-pointer"
              >
                <i className="ri-phone-fill text-crest-lime"></i>
                (707) 419-0434
              </a>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <a
                href="mailto:gcdestimates@gmail.com"
                className="inline-flex items-center gap-2 text-crest-deep/70 text-sm cursor-pointer hover:text-crest-deep"
              >
                <i className="ri-mail-fill text-crest-lime"></i>
                gcdestimates@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-2 mt-6">
              {socials.map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-crest-deep/15 text-crest-deep hover:bg-crest-deep hover:text-crest-lime transition-colors cursor-pointer"
                >
                  <i className={`${s.icon} text-base`}></i>
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="lg:col-span-2">
              <h4 className="font-display text-sm font-semibold text-crest-deep uppercase tracking-wider mb-4">
                {c.title}
              </h4>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-crest-deep/70 hover:text-crest-deep text-sm cursor-pointer"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-1">
            <h4 className="font-display text-sm font-semibold text-crest-deep uppercase tracking-wider mb-4">
              Social
            </h4>
            <a
              href="https://www.instagram.com/goldencoastdoors/"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-crest-deep/70 hover:text-crest-deep text-sm cursor-pointer"
            >
              @goldencoastdoors
            </a>
          </div>
        </div>

        <div className="border-t border-crest-deep/10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-crest-deep/60 text-xs">
            © {new Date().getFullYear()} Golden Coast Doors. All rights reserved. · Fairfield, CA 94533
          </p>
          <div className="flex items-center gap-5 text-xs">
            <a
              href="#"
              className="text-crest-deep/60 hover:text-crest-deep cursor-pointer"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-crest-deep/60 hover:text-crest-deep cursor-pointer"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}