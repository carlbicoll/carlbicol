import About from "@/components/about";
import Contact from "@/components/contact";
import Cursor from "@/components/cursor";
import Experience from "@/components/experience";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Nav from "@/components/nav";
import Skills from "@/components/skills";
import Work from "@/components/work";

export default function Home() {
  return (
    <>
      <div className="bp-grid" aria-hidden="true" />
      <Cursor />
      <Nav />

      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Work />
        <Skills />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
