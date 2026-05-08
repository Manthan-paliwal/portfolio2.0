"use client";

import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Projects from "@/components/portfolio/Projects";
import Contact from "@/components/portfolio/Contact";
import StarsBackground from "@/components/portfolio/StarsBackground";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <StarsBackground />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
    </main>
  );
}
