import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import PageHeader from "@/pages/_shared/PageHeader";
import { Link } from "react-router-dom";
import { FadeUp, Stagger, StaggerItem } from "@/pages/_shared/anim";
import JsonLd from "@/components/seo/JsonLd";
import { buildBlogListSchema } from "@/components/seo/schemas";
import { blogPosts } from "./data";

const pinnedSlugs = [
  "/blog/broken-garage-door-cable-fairfield-ca",
  "/blog/garage-door-panel-replacement-vs-new-door-fairfield-ca",
  "/blog/how-to-choose-garage-door-company-fairfield",
];

const orderedPosts = [
  ...pinnedSlugs.flatMap((slug) => blogPosts.filter((p) => p.slug === slug)),
  ...blogPosts.filter((p) => !pinnedSlugs.includes(p.slug)),
];

export default function BlogPage() {
  return (
    <div className="bg-crest-cream">
      <JsonLd data={buildBlogListSchema(blogPosts)} />
      <Navbar />
      <main>
        <PageHeader
          eyebrow="The Blog"
          title={
            <>
              Guides & advice for
              <br />
              <span className="text-crest-lime">your garage door.</span>
            </>
          }
          description="Practical, honest advice on garage door installation, repair, and maintenance — written for homeowners across Fairfield and the Bay Area."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Blog" },
          ]}
        />

        <section className="bg-crest-cream py-16 md:py-20">
          <div className="px-6 md:px-12">
            <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.08}>
              {orderedPosts.map((p) => (
                <StaggerItem key={p.slug}>
                  <Link
                    to={p.slug}
                    className="group h-full bg-white rounded-xl overflow-hidden border border-black/5 hover:border-crest-lime transition-colors flex flex-col cursor-pointer"
                  >
                    <div className="h-52 overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.title}
                        title={`${p.title} — garage door installation Fairfield CA`}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-3 text-xs text-crest-deep/55">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-crest-deep">
                          <i className="ri-price-tag-3-line text-crest-lime"></i>
                          {p.category}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-crest-deep/30" />
                        <span>{p.readingTime}</span>
                      </div>
                      <h2 className="font-display text-xl md:text-2xl text-crest-deep leading-snug mt-3 group-hover:text-crest-lime transition-colors">
                        {p.title}
                      </h2>
                      <p className="text-crest-deep/70 text-sm leading-relaxed mt-3">
                        {p.description}
                      </p>
                      <div className="mt-auto pt-5 flex items-center justify-between">
                        <span className="text-xs text-crest-deep/50">
                          {new Date(p.datePublished + "T00:00:00").toLocaleDateString(
                            "en-US",
                            { month: "long", day: "numeric", year: "numeric" }
                          )}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-crest-deep font-semibold text-sm whitespace-nowrap">
                          Read more
                          <i className="ri-arrow-right-line"></i>
                        </span>
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>

            {/* CTA */}
            <FadeUp className="mt-16">
              <div className="bg-crest-deep rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl text-white">
                    Have a specific question about your door?
                  </h3>
                  <p className="text-white/65 mt-2 max-w-2xl">
                    Every home is different. Tell us what is going on and we
                    will give you a straight, no-pressure answer and a free estimate.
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
                    className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap hover:bg-white/10 transition-colors"
                  >
                    Free Estimate
                    <i className="ri-arrow-right-up-line"></i>
                  </Link>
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