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

      gsap.utils.toArray<HTMLElement>(".about-slice-parallax").forEach((slice, idx) => {
        const shift = idx % 2 === 0 ? 18 : -18;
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
              scrub: 0.9,
            },
          }
        );
      });

      // Architectural pillars dropping to the ground with synchronized dust puff on impact
      const pillars = gsap.utils.toArray<HTMLElement>(".pillar-drop-item");
      if (pillars.length && galleryRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: galleryRef.current,
            start: "top 82%",
            once: true,
          },
        });

        pillars.forEach((pillar, idx) => {
          const startAt = idx * 0.11;
          const dustLeft = pillar.parentElement?.querySelector(".pillar-dust-l");
          const dustRight = pillar.parentElement?.querySelector(".pillar-dust-r");
          const dustCenter = pillar.parentElement?.querySelector(".pillar-dust-c");
          const groundShadow = pillar.parentElement?.querySelector(".pillar-ground-shadow");

          tl.fromTo(
            pillar,
            { y: -150, scaleY: 1.05, opacity: 0 },
            {
              y: 0,
              scaleY: 1,
              opacity: 1,
              duration: 0.72,
              ease: "bounce.out",
              force3D: true,
            },
            startAt
          );

          if (groundShadow) {
            tl.fromTo(
              groundShadow,
              { scaleX: 0.35, opacity: 0 },
              { scaleX: 1, opacity: 1, duration: 0.28, ease: "power2.out" },
              startAt + 0.24
            );
          }

          if (dustLeft && dustRight && dustCenter) {
            tl.fromTo(
              dustLeft,
              { x: 0, y: 0, scale: 0.35, opacity: 0 },
              {
                x: -44,
                y: -18,
                scale: 1.65,
                opacity: 0,
                duration: 0.85,
                ease: "power2.out",
                startAt: { opacity: 0.75 },
              },
              startAt + 0.26
            )
              .fromTo(
                dustRight,
                { x: 0, y: 0, scale: 0.35, opacity: 0 },
                {
                  x: 44,
                  y: -18,
                  scale: 1.65,
                  opacity: 0,
                  duration: 0.85,
                  ease: "power2.out",
                  startAt: { opacity: 0.75 },
                },
                startAt + 0.26
              )
              .fromTo(
                dustCenter,
                { y: 4, scale: 0.5, opacity: 0 },
                {
                  y: -24,
                  scale: 1.45,
                  opacity: 0,
                  duration: 0.9,
                  ease: "power2.out",
                  startAt: { opacity: 0.55 },
                },
                startAt + 0.26
              );
          }
        });
      }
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

      {/* Interactive Falling Architectural Pillars (Desktop) & Swipeable Track (Mobile) */}
      <div
        ref={galleryRef}
        className="relative z-10 mx-auto mt-14 max-w-[88rem] px-5 sm:px-8 lg:px-14"
      >
        {/* Subtle Architectural Ground Datum Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-14 bottom-0 left-14 hidden h-px bg-gradient-to-r from-transparent via-ink/15 to-transparent lg:block"
        />

        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 lg:h-[395px] lg:gap-4 lg:overflow-visible lg:pb-3">
          {ARCHITECTURAL_SLICES.map((item, idx) => {
            const isActive = activeSlice === idx;
            return (
              <div
                key={item.title}
                className={`about-slice-parallax relative h-[260px] w-[78vw] shrink-0 snap-start transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform sm:w-[320px] lg:h-full lg:w-auto lg:shrink ${
                  isActive ? "lg:flex-[3.2]" : "lg:flex-[0.85]"
                }`}
              >
                {/* Ground Impact Shadow */}
                <div
                  aria-hidden="true"
                  className="pillar-ground-shadow pointer-events-none absolute -bottom-2.5 inset-x-4 h-3 rounded-full bg-ink/18 blur-md"
                />

                {/* Ground Impact Dust Puffs (Left, Center, Right) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 -bottom-2 left-0 z-20 flex items-end justify-center overflow-visible"
                >
                  <span className="pillar-dust-l h-10 w-16 rounded-full bg-stone-400/55 blur-lg opacity-0" />
                  <span className="pillar-dust-c -mx-4 h-12 w-24 rounded-full bg-stone-300/60 blur-xl opacity-0" />
                  <span className="pillar-dust-r h-10 w-16 rounded-full bg-stone-400/55 blur-lg opacity-0" />
                </div>

                <button
                  type="button"
                  onMouseEnter={() => setActiveSlice(idx)}
                  onFocus={() => setActiveSlice(idx)}
                  onClick={() => setActiveSlice(idx)}
                  className="pillar-drop-item group relative h-full w-full origin-bottom overflow-hidden rounded-[1.75rem] bg-ink text-left will-change-transform"
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 78vw, 560px"
                    className={`object-cover transition-transform duration-700 ${
                      isActive ? "scale-[1.03]" : "scale-[1.12] opacity-85 group-hover:opacity-100"
                    }`}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-75 lg:opacity-60"
                    }`}
                  />

                  {/* Vertical Index Badge */}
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
