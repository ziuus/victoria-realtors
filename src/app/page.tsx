"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import WhySection from "@/components/WhySection";
import JourneySection from "@/components/JourneySection";
import ProjectsSection from "@/components/ProjectsSection";
import EmiCalculatorSection from "@/components/EmiCalculatorSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BlogsSection from "@/components/BlogsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { ScrollProgressBar } from "@/components/ui/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <ScrollProgressBar />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <WhySection />
        <JourneySection />
        <ProjectsSection onSelectProjectForEnquiry={setSelectedProject} />
        <EmiCalculatorSection />
        <TestimonialsSection />
        <BlogsSection />
        <ContactSection
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
      </main>
      <Footer />
    </>
  );
}
