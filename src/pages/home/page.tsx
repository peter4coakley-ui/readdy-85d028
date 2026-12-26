import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { buildLocalBusinessSchema } from "@/components/seo/schemas";

export default function Home() {
  return (
    <div className="bg-crest-cream">
      <JsonLd data={buildLocalBusinessSchema()} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}