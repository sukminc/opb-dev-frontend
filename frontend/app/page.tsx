import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Solutions from "./components/Solutions";
import Process from "./components/Process";
import WhyMe from "./components/WhyMe";
import InquiryForm from "./components/InquiryForm";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-transparent text-[#e9f4ec]">
      <Navbar />
      <Hero />
      <Solutions />
      <Process />
      <WhyMe />
      <InquiryForm />
      <Experience />
      <Skills />
      <Projects />
      <AboutSection />
      <Footer />
    </main>
  );
}
