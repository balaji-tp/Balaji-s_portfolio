import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Timeline from "../components/Timeline";
import Footer from "../components/Footer";
import PortalTransition from "../components/PortalTransition";

export default function Home() {
  return (
    <>
      <PortalTransition />
      <Navbar />
      <main className="relative">
        <Hero />
        <Skills />
        <Projects />
        <Timeline />
      </main>
      <Footer />
    </>
  );
}
