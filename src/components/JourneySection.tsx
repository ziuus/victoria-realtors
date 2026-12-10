"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ArrowRight } from "lucide-react";
import { JOURNEY_STEPS } from "@/data/victoria";
import { ScrollReveal } from "@/components/ui/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

const JOURNEY_MEDIA = [
  {
    src: "/img/sarovaram.jpg",
    box: "aspect-[4/4.3] rounded-t-full rounded-b-2xl",
    imgClass: "object-cover",
    align: "left" as const,
  },
  {
    src: "/img/3d-blueprint.jpg",
    box: "aspect-[4/3]",
    imgClass: "object-contain mix-blend-multiply",
    align: "right" as const,
  },
  {
    src: "/img/madhavam.jpg",
    box: "aspect-[16/10] rounded-[2.25rem]",
    imgClass: "object-cover",
    align: "left" as const,
  },
  {
    src: "/img/pranavam.jpg",
    box: "aspect-[16/10] rounded-t-[2.5rem] rounded-b-2xl",
    imgClass: "object-cover",
    align: "right" as const,
  },
];

export default function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      if (pathRef.current) {
        gsap.fromTo(
          pathRef.current,
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "bottom 80%",
              scrub: 1.1,
            },
          }
        );
      }

      mm.add("(min-width: 1024px)", () => {
        gsap.utils.toArray<HTMLElement>(".journey-parallax-media").forEach((el, idx) => {
          gsap.fromTo(
            el,
            { y: idx % 2 === 0 ? 40 : 52 },
            {
              y: idx % 2 === 0 ? -40 : -52,
              force3D: true,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.1,
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>(".journey-parallax-img").forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.08 },
            {
              scale: 1,
              force3D: true,
              ease: "none",
              scrollTrigger: {
                trigger: img,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.1,
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>(".journey-parallax-copy").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 20 },
            {
              y: -20,
              force3D: true,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.1,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative scroll-mt-20 overflow-hidden bg-bg py-20 lg:py-28"
    >
      {/* Subtle Ambient Light Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-brand/[0.04] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-ink/10 bg-surface px-3.5 py-1 text-xs font-medium text-ink">
              Our Journey
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.03] text-ink sm:text-5xl lg:text-[3.5rem]">
              How your villa{" "}
              <span className="text-brand">takes shape.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Four deliberate milestones guiding you from site selection to keys
            in hand.
          </p>
        </ScrollReveal>

        {/* Winding Architectural S-Curve Story Path */}
        <div className="relative mt-16 lg:mt-20">
          {/* Desktop GSAP DrawSVG S-Curve Path */}
          <svg
            viewBox="0 0 1000 1100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            <path
              d="M 280 80 C 680 140, 740 310, 480 420 C 200 530, 220 710, 560 810 C 780 880, 760 1000, 620 1060"
              fill="none"
              stroke="rgba(20,20,20,0.08)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              ref={pathRef}
              d="M 280 80 C 680 140, 740 310, 480 420 C 200 530, 220 710, 560 810 C 780 880, 760 1000, 620 1060"
              fill="none"
              stroke="#e4122b"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 space-y-16 lg:space-y-24">
            {JOURNEY_STEPS.map((item, idx) => {
              const media = JOURNEY_MEDIA[idx];
              const isMediaLeft = media.align === "left";

              return (
                <div
                  key={item.step}
                  className="grid items-center gap-8 md:grid-cols-12 lg:gap-14"
                >
                  {/* Visual Portal Column */}
                  <div
                    className={`journey-parallax-media will-change-transform md:col-span-6 ${
                      isMediaLeft ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <div
                      className={`relative mx-auto w-full overflow-hidden ${media.box} ${
                        idx === 0
                          ? "max-w-[320px]"
                          : idx === 1
                          ? "max-w-[440px]"
                          : "max-w-[480px] shadow-[0_24px_60px_rgba(20,20,20,0.08)]"
                      } ${idx === 0 ? "shadow-[0_24px_60px_rgba(20,20,20,0.08)]" : ""}`}
                    >
                      <Image
                        src={media.src}
                        alt={item.title}
                        fill
                        quality={95}
                        sizes="(max-width: 768px) 100vw, 480px"
                        className={`journey-parallax-img origin-bottom will-change-transform ${
                          idx === 1 ? "" : "dslr-grade"
                        } ${media.imgClass}`}
                      />
                    </div>
                  </div>

                  {/* Editorial Step Copy Column */}
                  <div
                    className={`journey-parallax-copy will-change-transform md:col-span-6 ${
                      isMediaLeft ? "md:order-2 md:pl-6" : "md:order-1 md:pr-6 lg:text-right"
                    }`}
                  >
                    <div
                      className={`inline-flex items-center gap-2 ${
                        !isMediaLeft ? "lg:flex-row-reverse" : ""
                      }`}
                    >
                      <span className="font-mono-num text-xs font-bold tracking-widest text-ink/70">
                        {item.step}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-brand" />
                    </div>

                    <h3 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base ${
                        !isMediaLeft ? "lg:ml-auto" : ""
                      }`}
                    >
                      {item.description}
                    </p>

                    <a
                      href={idx === 2 ? "#emi" : idx === 0 ? "#projects" : "#contact"}
                      className="group mt-5 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-surface px-5 py-2.5 text-xs font-semibold text-ink shadow-sm transition hover:border-brand hover:bg-brand hover:text-white"
                    >
                      {idx === 0
                        ? "Explore Communities"
                        : idx === 1
                        ? "Book Site Visit"
                        : idx === 2
                        ? "Check EMI & Loans"
                        : "Talk to Our Team"}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
