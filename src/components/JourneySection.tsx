"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { JOURNEY_STEPS } from "@/data/victoria";
import { ScrollReveal } from "@/components/ui/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const STEP_IMAGES = [
  "/img/sarovaram.jpg",
  "/img/madhavam.jpg",
  "/img/himam.jpg",
  "/img/pranavam.jpg",
];

export default function JourneySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (railFillRef.current && trackRef.current) {
        gsap.fromTo(
          railFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 65%",
              end: "bottom 65%",
              scrub: 0.6,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".journey-step-card").forEach((card) => {
        gsap.from(card, {
          y: 24,
          opacity: 0,
          duration: 0.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true,
          },
        });
      });
    }, trackRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="relative scroll-mt-20 bg-bg py-20 lg:py-24">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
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

        {/* Pure Vertical Scroll-Driven Sticky Stage */}
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Sticky Photo Stage that updates as you scroll vertically */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-ink shadow-[0_24px_60px_rgba(20,20,20,0.12)]">
              {STEP_IMAGES.map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt={JOURNEY_STEPS[idx].title}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    idx === activeIdx
                      ? "opacity-100 scale-100"
                      : "pointer-events-none opacity-0 scale-105"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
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

          {/* Right: GSAP Vertical Scrubbed Crimson Rail + Natural Vertical Chapters */}
          <div ref={trackRef} className="relative pl-7 lg:col-span-6 lg:pl-10">
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-1.5 w-[2px] bg-ink/10"
            >
              <div ref={railFillRef} className="h-full w-full bg-brand" />
            </div>

            <div className="space-y-8 lg:space-y-12">
              {JOURNEY_STEPS.map((item, idx) => {
                const isCurrent = idx === activeIdx;
                return (
                  <motion.div
                    key={item.step}
                    onViewportEnter={() => setActiveIdx(idx)}
                    viewport={{ margin: "-35% 0px -35% 0px" }}
                    onClick={() => setActiveIdx(idx)}
                    className={`journey-step-card cursor-pointer rounded-3xl p-7 transition-all duration-500 sm:p-8 ${
                      isCurrent
                        ? "bg-surface shadow-[0_20px_50px_rgba(20,20,20,0.06)]"
                        : "bg-surface/65 opacity-60 hover:opacity-95"
                    }`}
                  >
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
                    <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                      {item.description}
                    </p>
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
