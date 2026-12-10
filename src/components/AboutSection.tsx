"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NumberFlow from "@number-flow/react";
import { useInView } from "motion/react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { HERO_SLIDES, PROJECTS, STATS } from "@/data/victoria";
import ParticleField from "@/components/ParticleField";
import { ScrollReveal } from "@/components/ui/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const ARCHITECTURAL_SLICES = [
  ...HERO_SLIDES.slice(0, 3).map((s) => ({
    src: s.src,
    title: s.project,
    location: s.location,
  })),
  ...PROJECTS.filter((p) => ["udayam", "sarovaram"].includes(p.id)).map((p) => ({
    src: p.image,
    title: p.name,
    location: `${p.area}, ${p.district}`,
  })),
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.4 });
  const [activeSlice, setActiveSlice] = useState(0);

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
              scrub: 1.1,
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
            scrub: 1.1,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".about-slice-parallax").forEach((slice, idx) => {
        const shift = idx % 2 === 0 ? 22 : -22;
        gsap.fromTo(
          slice,
          { y: shift },
          {
            y: -shift,
            force3D: true,
            ease: "none",
            scrollTrigger: {
              trigger: galleryRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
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
              Twenty years of{" "}
              <span className="text-brand">enduring neighbourhoods.</span>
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

      {/* Interactive Expanding Architectural Slices (Desktop) & Swipeable Track (Mobile) */}
      <div
        ref={galleryRef}
        className="relative z-10 mx-auto mt-14 max-w-[88rem] px-5 sm:px-8 lg:px-14"
      >
        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 lg:h-[380px] lg:gap-4 lg:overflow-visible lg:pb-0">
          {ARCHITECTURAL_SLICES.map((item, idx) => {
            const isActive = activeSlice === idx;
            return (
              <button
                key={item.title}
                type="button"
                onMouseEnter={() => setActiveSlice(idx)}
                onFocus={() => setActiveSlice(idx)}
                onClick={() => setActiveSlice(idx)}
                className={`about-slice-parallax group relative h-[260px] w-[78vw] shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-ink text-left transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform sm:w-[320px] lg:h-full lg:w-auto lg:shrink ${
                  isActive ? "lg:flex-[3.2]" : "lg:flex-[0.85]"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 78vw, 560px"
                  className={`dslr-grade object-cover transition-transform duration-700 ${
                    isActive ? "scale-[1.03]" : "scale-[1.12] opacity-85 group-hover:opacity-100"
                  }`}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-75 lg:opacity-60"
                  }`}
                />

                {/* Vertical Index Badge when Collapsed on Desktop */}
                <span
                  className={`font-mono-num absolute top-5 left-5 rounded-full px-2.5 py-1 text-[11px] font-bold transition-all duration-300 ${
                    isActive
                      ? "bg-brand text-white"
                      : "bg-white/15 text-white backdrop-blur-sm"
                  }`}
                >
                  0{idx + 1}
                </span>

                {/* Caption */}
                <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                  <div
                    className={`font-display font-bold transition-all duration-500 ${
                      isActive
                        ? "text-xl sm:text-2xl"
                        : "text-base lg:truncate lg:text-sm"
                    }`}
                  >
                    {item.title}
                  </div>
                  <div
                    className={`mt-1 flex items-center gap-1.5 text-xs text-white/80 transition-all duration-500 ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "lg:translate-y-2 lg:opacity-0"
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-brand" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
