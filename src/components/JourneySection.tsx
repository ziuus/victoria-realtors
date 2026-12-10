"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { JOURNEY_STEPS } from "@/data/victoria";
import { ScrollReveal } from "@/components/ui/MotionPrimitives";
import JourneyMorphCanvas from "@/components/JourneyMorphCanvas";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

const STEP_IMAGES = [
  "/img/sarovaram.jpg",
  "/img/madhavam.jpg",
  "/img/himam.jpg",
  "/img/pranavam.jpg",
];

function DrawnStepIcon({ index }: { index: number }) {
  if (index === 0) {
    // Architectural Villa Elevation & Compass
    return (
      <svg viewBox="0 0 64 64" fill="none" className="h-12 w-12 shrink-0">
        <path
          d="M10 32 L32 14 L54 32"
          stroke="#e4122b"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="journey-draw-path"
        />
        <path
          d="M16 30 V52 H48 V30"
          stroke="#141414"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="journey-draw-path"
        />
        <rect
          x="27"
          y="37"
          width="10"
          height="15"
          stroke="#e4122b"
          strokeWidth="2"
          className="journey-draw-path"
        />
      </svg>
    );
  }
  if (index === 1) {
    // Site Plan & Architectural Drafting Ruler
    return (
      <svg viewBox="0 0 64 64" fill="none" className="h-12 w-12 shrink-0">
        <rect
          x="12"
          y="16"
          width="40"
          height="32"
          rx="3"
          stroke="#141414"
          strokeWidth="2.2"
          className="journey-draw-path"
        />
        <path
          d="M20 34 L30 24 L42 34"
          stroke="#e4122b"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="journey-draw-path"
        />
        <line
          x1="20"
          y1="42"
          x2="44"
          y2="42"
          stroke="#141414"
          strokeWidth="2"
          strokeLinecap="round"
          className="journey-draw-path"
        />
      </svg>
    );
  }
  if (index === 2) {
    // Verified Cost Sheet & Loan Sanction
    return (
      <svg viewBox="0 0 64 64" fill="none" className="h-12 w-12 shrink-0">
        <path
          d="M18 12 H40 L48 20 V52 H18 Z"
          stroke="#141414"
          strokeWidth="2.2"
          strokeLinejoin="round"
          className="journey-draw-path"
        />
        <path
          d="M25 30 L30 35 L40 24"
          stroke="#e4122b"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="journey-draw-path"
        />
        <line
          x1="24"
          y1="43"
          x2="42"
          y2="43"
          stroke="#141414"
          strokeWidth="2"
          strokeLinecap="round"
          className="journey-draw-path"
        />
      </svg>
    );
  }
  // Villa Key & Handover Shield
  return (
    <svg viewBox="0 0 64 64" fill="none" className="h-12 w-12 shrink-0">
      <circle
        cx="22"
        cy="32"
        r="9"
        stroke="#e4122b"
        strokeWidth="2.4"
        className="journey-draw-path"
      />
      <path
        d="M31 32 H52 M44 32 V40 M50 32 V38"
        stroke="#141414"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="journey-draw-path"
      />
    </svg>
  );
}

export default function JourneySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (railFillRef.current && trackRef.current) {
        gsap.fromTo(
          railFillRef.current,
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 0.5,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".journey-step-card").forEach((card) => {
        const paths = card.querySelectorAll<SVGElement>(".journey-draw-path");
        gsap.from(card, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 86%",
            once: true,
          },
        });

        if (paths.length) {
          gsap.fromTo(
            paths,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 1.0,
              stagger: 0.14,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 84%",
                once: true,
              },
            }
          );
        }
      });
    }, trackRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="relative scroll-mt-20 overflow-hidden bg-bg py-20 lg:py-24">
      {/* Subtle Background 3D Morphing Particle Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-20"
      >
        <JourneyMorphCanvas activeIdx={activeIdx} />
      </div>

      <div className="relative z-10 mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-ink/10 bg-surface px-3.5 py-1 text-xs font-medium text-ink">
              Your Journey
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">
              Four clear steps{" "}
              <span className="text-brand">to your keys.</span>
            </h2>
          </div>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-ink transition hover:text-brand"
          >
            Schedule a site visit
            <ArrowUpRight className="h-4 w-4 text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </ScrollReveal>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Full-Height Sticky Architectural Villa Photography */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-ink shadow-[0_24px_60px_rgba(20,20,20,0.12)] lg:aspect-auto lg:h-[calc(100vh-8rem)] lg:min-h-[540px]">
              {STEP_IMAGES.map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt={JOURNEY_STEPS[idx].title}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full origin-bottom scale-[1.06] object-cover transition-all duration-700 ${
                    idx === activeIdx
                      ? "opacity-100 scale-100"
                      : "pointer-events-none opacity-0 scale-105"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between text-white">
                <div className="font-display text-xl font-bold sm:text-2xl">
                  <span className="font-mono-num mr-2 text-brand">
                    {JOURNEY_STEPS[activeIdx].step}
                  </span>
                  {JOURNEY_STEPS[activeIdx].title}
                </div>
                <div className="flex gap-1.5">
                  {JOURNEY_STEPS.map((st, i) => (
                    <button
                      key={st.step}
                      type="button"
                      aria-label={`Jump to ${st.title}`}
                      onClick={() => setActiveIdx(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === activeIdx ? "w-7 bg-brand" : "w-2 bg-white/35"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: GSAP Scroll-Drawn SVG Icons + Minimal Step Cards */}
          <div ref={trackRef} className="relative pl-7 lg:col-span-6 lg:pl-10">
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-1.5 w-[2px] bg-ink/10"
            >
              <div ref={railFillRef} className="h-full w-full bg-brand" />
            </div>

            <div className="space-y-8 lg:space-y-10">
              {JOURNEY_STEPS.map((item, idx) => {
                const isCurrent = idx === activeIdx;
                return (
                  <motion.div
                    key={item.step}
                    onViewportEnter={() => setActiveIdx(idx)}
                    viewport={{ margin: "-35% 0px -35% 0px" }}
                    onClick={() => setActiveIdx(idx)}
                    className={`journey-step-card flex cursor-pointer items-start justify-between gap-5 rounded-3xl p-7 transition-all duration-500 sm:p-8 ${
                      isCurrent
                        ? "bg-surface shadow-[0_20px_50px_rgba(20,20,20,0.06)]"
                        : "bg-surface/65 opacity-60 hover:opacity-95"
                    }`}
                  >
                    <div>
                      <span
                        className={`font-mono-num inline-flex rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                          isCurrent
                            ? "bg-brand text-white"
                            : "bg-ink/8 text-muted"
                        }`}
                      >
                        {item.step}
                      </span>

                      <h3 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                        {item.description}
                      </p>
                    </div>

                    <div className="hidden rounded-2xl bg-bg p-3 sm:block">
                      <DrawnStepIcon index={idx} />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
