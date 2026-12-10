"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2 } from "lucide-react";
import { WHY_PILLARS } from "@/data/victoria";
import { ScrollReveal } from "@/components/ui/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

export default function WhySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".why-louver-blade", {
        y: 54,
        scaleY: 0.85,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        transformOrigin: "bottom center",
        scrollTrigger: {
          trigger: deckRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, deckRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="why" className="relative scroll-mt-20 bg-ink py-20 text-white lg:py-24">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-white/15 px-3.5 py-1 text-xs font-medium text-white/80">
              Why Victoria
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-5xl">
              Six architectural{" "}
              <span className="text-brand">promises.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/60">
            Select any pillar to inspect how we build.
          </p>
        </ScrollReveal>

        {/* Interactive Architectural Louver Blades with GSAP Shutter Unfold */}
        <div
          ref={deckRef}
          className="mt-12 flex flex-col gap-3 lg:h-[500px] lg:flex-row"
        >
          {WHY_PILLARS.map((pillar, idx) => {
            const active = idx === activeIdx;
            return (
              <div
                key={pillar.id}
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                className={`why-louver-blade group relative overflow-hidden rounded-[1.75rem] border transition-[flex,min-height,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active
                    ? "min-h-[340px] border-brand/70 lg:min-h-0 lg:flex-[3.4]"
                    : "min-h-[74px] border-white/12 bg-white/[0.03] hover:border-white/30 lg:min-h-0 lg:flex-[0.75]"
                }`}
              >
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    active
                      ? "scale-100 opacity-55"
                      : "scale-110 opacity-15 grayscale"
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    active
                      ? "bg-gradient-to-t from-ink via-ink/60 to-ink/20"
                      : "bg-ink/70"
                  }`}
                />

                {!active && (
                  <div className="relative z-10 flex h-full items-center justify-between px-6 py-4 lg:flex-col lg:py-7">
                    <span className="font-mono-num text-xs font-bold text-brand">
                      {pillar.index}
                    </span>
                    <span className="font-head text-base font-bold tracking-wide text-white/85 lg:[writing-mode:vertical-rl] lg:rotate-180 lg:text-lg">
                      {pillar.title}
                    </span>
                    <span className="font-mono-num text-[11px] text-white/40 lg:hidden">
                      Tap →
                    </span>
                  </div>
                )}

                {active && (
                  <div className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-9">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-num text-xs font-bold text-brand">
                        {pillar.index}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80">
                        <CheckCircle2 className="h-3.5 w-3.5 text-brand" />
                        {pillar.highlight}
                      </span>
                    </div>

                    <div className="max-w-lg">
                      <h3 className="font-head text-2xl font-bold text-white sm:text-4xl">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                        {pillar.summary}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
