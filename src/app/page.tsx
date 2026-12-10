"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "motion/react";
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
    gsap.config({ force3D: true, nullTargetWarn: false });
    ScrollTrigger.config({ ignoreMobileResize: true });

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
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
    </MotionConfig>
  );
}
