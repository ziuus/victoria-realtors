"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NumberFlow from "@number-flow/react";
import { useInView } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { HERO_SLIDES, PROJECTS, STATS } from "@/data/victoria";
import ParticleField from "@/components/ParticleField";
import { ScrollReveal } from "@/components/ui/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const CLEAN_REEL = [
  ...HERO_SLIDES.map((s) => ({
    src: s.src,
    title: s.project,
    location: s.location,
  })),
  ...PROJECTS.filter((p) =>
    ["nayanam", "udayam", "dhivyam", "swaram", "tanima"].includes(p.id)
  ).map((p) => ({
    src: p.image,
    title: p.name,
    location: `${p.area}, ${p.district}`,
  })),
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reelWrapRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.4 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current,
          { y: 55 },
          {
            y: -45,
            force3D: true,
            ease: "none",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      }

      gsap.fromTo(
        ".about-heading-parallax",
        { y: 36 },
        {
          y: -30,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "center top",
            scrub: 0.85,
          },
        }
      );

      gsap.fromTo(
        ".about-reel-single",
        { xPercent: 4 },
        {
          xPercent: -36,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: reelWrapRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".about-reel-card").forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: idx % 2 === 0 ? 18 : -18 },
          {
            y: idx % 2 === 0 ? -18 : 18,
            force3D: true,
            ease: "none",
            scrollTrigger: {
              trigger: reelWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative scroll-mt-20 overflow-hidden rounded-t-[2.5rem] bg-surface pt-20 pb-20 lg:pt-24 lg:pb-24"
    >
      <ParticleField density={30000} />

      <div className="relative z-10 mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
        <div className="about-heading-parallax grid items-end gap-8 will-change-transform lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-8">
            <span className="inline-flex items-center rounded-full border border-ink/10 bg-bg px-3.5 py-1 text-xs font-medium text-ink">
              About Victoria
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.06] text-ink sm:text-5xl lg:text-[3.3rem]">
              Building trust,{" "}
              <span className="text-brand">brick by brick.</span>
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              Two decades of clear-title villa communities across Palakkad,
              Ottapalam, and Thrissur.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-4 lg:text-right">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-bg px-6 py-3 text-sm font-semibold text-ink transition hover:bg-brand hover:text-white"
            >
              Our Communities
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </ScrollReveal>
        </div>

        {/* Clean Borderless Divide Grid (like FabHome) */}
        <div
          ref={statsRef}
          className="mt-14 grid grid-cols-2 gap-y-8 divide-ink/8 sm:grid-cols-4 sm:divide-x"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="px-2 sm:px-7 first:sm:pl-0">
              <div className="font-mono-num flex items-baseline text-3xl font-bold text-ink sm:text-5xl">
                <NumberFlow value={statsInView ? stat.value : 0} />
                <span className="text-brand">{stat.suffix}</span>
              </div>
              <div className="mt-1.5 text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll-Scrubbed Villa Filmstrip */}
      <div
        ref={reelWrapRef}
        className="relative z-10 mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
      >
        <div className="about-reel-single flex w-max gap-4 will-change-transform sm:gap-5">
          {CLEAN_REEL.map((item) => (
            <div
              key={item.title}
              className="about-reel-card group relative aspect-[16/10] w-[250px] shrink-0 overflow-hidden rounded-2xl bg-ink will-change-transform sm:w-[340px]"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 250px, 340px"
                className="origin-bottom scale-[1.12] object-cover transition duration-500 group-hover:scale-[1.16]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 pt-8 pb-3.5 text-white">
                <div className="text-xs font-bold">{item.title}</div>
                <div className="text-[11px] text-white/75">{item.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
