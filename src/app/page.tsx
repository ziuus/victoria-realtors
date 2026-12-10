"use client";

import { useState } from "react";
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

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<string | undefined>(
    undefined
  );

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
