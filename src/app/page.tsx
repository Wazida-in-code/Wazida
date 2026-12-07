import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import WelcomeMessage from "@/components/WelcomeMessage";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Wazida-M-Esha",
};

export default function Home() {
  return (
    <>
      <Navbar />
      <WelcomeMessage />
      <main>
        <Hero />
        <div className="section-divider" />
        <About />
        <div className="section-divider" />
        <Education />
        <div className="section-divider" />
        <Skills />
        <div className="section-divider" />
        <Projects />
        <div className="section-divider" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
