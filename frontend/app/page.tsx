import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Solutions from "./components/Solutions";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-transparent text-[#e9f4ec]">
      <Navbar />
      <Hero />
      <Experience />
      <Skills />
      <Projects />
      <Solutions />
      <AboutSection />
      <Footer />
    </main>
  );
}
