"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/victoria";
import { ScrollReveal, SpotlightCard } from "@/components/ui/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonial-tilt", {
        rotateX: 16,
        y: 44,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        transformPerspective: 900,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      gsap.fromTo(
        ".testimonials-track-parallax",
        { x: 64, y: 44 },
        {
          x: -64,
          y: -36,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.1,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".testimonial-slide-parallax").forEach((slide, idx) => {
        const shift = idx % 2 === 0 ? 18 : -22;
        gsap.fromTo(
          slide,
          { y: shift },
          {
            y: -shift,
            force3D: true,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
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

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section ref={sectionRef} className="relative overflow-x-clip bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
        <ScrollReveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-ink/10 bg-bg px-3.5 py-1 text-xs font-medium text-ink">
              Testimonials
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">
              Families who chose{" "}
              <span className="text-brand">Victoria.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous testimonial"
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-surface text-ink transition hover:border-ink hover:bg-ink hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next testimonial"
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-surface text-ink transition hover:border-brand hover:bg-brand hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
        <div
          ref={emblaRef}
          className="testimonials-track-parallax mt-10 cursor-grab overflow-hidden will-change-transform active:cursor-grabbing"
        >
          <div className="flex gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="testimonial-slide-parallax min-w-0 flex-[0_0_85%] will-change-transform sm:flex-[0_0_400px]"
              >
                <SpotlightCard className="testimonial-tilt flex h-full flex-col justify-between rounded-2xl bg-bg p-7 shadow-[0_8px_28px_rgba(20,20,20,0.03)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: item.rating }).map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            className="h-3.5 w-3.5 fill-brand text-brand"
                          />
                        ))}
                      </div>
                      {item.tag && (
                        <span className="font-mono-num text-[11px] font-bold uppercase tracking-wider text-brand">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-ink/85 sm:text-base">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-ink/8 pt-4">
                    <div className="font-display text-sm font-bold text-ink">
                      {item.name}
                    </div>
                    <div className="text-xs text-muted">{item.project}</div>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
