"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const ARCHITECTURAL_CARDS = [
  {
    title: "Ready-to-occupy villas",
    description:
      "Move-in ready gated homes built on schedule with verified finishing.",
    image: "/img/3d-keys.jpg",
    href: "#projects",
    featured: false,
  },
  {
    title: "Plans & 3D elevation",
    description:
      "Floor plans and 3D views tailored before construction begins.",
    image: "/img/3d-blueprint.jpg",
    href: "#process",
    featured: false,
  },
  {
    title: "Turnkey interior craft",
    description:
      "Kitchens, wardrobes, ceilings, and lighting finished by one team.",
    image: "/img/3d-interior.jpg",
    href: "#contact",
    featured: true,
  },
  {
    title: "20+ years engineering",
    description:
      "Structural quality checks at every stage across 22+ communities.",
    image: "/img/3d-villa-build.jpg",
    href: "#about",
    featured: false,
  },
  {
    title: "Prime Kerala corridors",
    description:
      "Selected gated enclaves across Palakkad, Ottapalam, and Thrissur.",
    image: "/img/3d-corridor.jpg",
    href: "#projects",
    featured: false,
  },
  {
    title: "Clear titles & NRI loans",
    description:
      "Pre-approved bank tie-ups, clear deeds, and remote NRI guidance.",
    image: "/img/3d-finance.jpg",
    href: "#emi",
    featured: false,
  },
];

export default function WhySection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.utils.toArray<HTMLElement>(".why-parallax-col").forEach((card, idx) => {
        const col = idx % 3;
        const shift = col === 1 ? 84 : col === 2 ? 44 : 24;
        gsap.fromTo(
          card,
          { y: shift },
          {
            y: -shift,
            force3D: true,
            ease: "none",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".why-3d-prop").forEach((prop, idx) => {
        gsap.fromTo(
          prop,
          { y: 38, rotate: idx % 2 === 0 ? -6 : 6, scale: 0.92 },
          {
            y: -42,
            rotate: idx % 2 === 0 ? 6 : -6,
            scale: 1.06,
            force3D: true,
            ease: "none",
            scrollTrigger: {
              trigger: prop,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      id="why"
      className="relative scroll-mt-20 bg-bg py-20 text-ink lg:py-24"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-ink/10 bg-surface px-3.5 py-1 text-xs font-medium text-ink">
              Why Victoria
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.05] text-ink sm:text-5xl">
              Everything your villa needs,{" "}
              <span className="text-brand">under one roof.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-muted">
            One accountable team for design, structure, finance, and lifelong
            handover care.
          </p>
        </ScrollReveal>

        <div ref={gridRef} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ARCHITECTURAL_CARDS.map((card, idx) => (
            <motion.a
              key={card.title}
              href={card.href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.55, delay: idx * 0.05 }}
              className={`why-parallax-col group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[1.75rem] p-7 will-change-transform transition-shadow duration-300 sm:p-8 ${
                card.featured
                  ? "bg-tint/60 text-ink ring-1 ring-brand/20 shadow-[0_18px_46px_rgba(228,18,43,0.08)]"
                  : "bg-surface text-ink shadow-[0_14px_40px_rgba(20,20,20,0.05)] hover:shadow-[0_24px_54px_rgba(20,20,20,0.09)]"
              }`}
            >
              {/* Soft Corner Halo Behind 3D Prop */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-8 -bottom-8 h-48 w-48 rounded-full transition-transform duration-500 group-hover:scale-110 ${
                  card.featured ? "bg-brand/10" : "bg-brand/[0.06]"
                }`}
              />

              {/* Top Copy */}
              <div className="relative z-10 max-w-[66%]">
                <h3 className="font-display text-xl font-bold leading-snug sm:text-2xl">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-sm">
                  {card.description}
                </p>
              </div>

              {/* Bottom-Left Action Circle */}
              <div className="relative z-10 mt-8">
                <span
                  className={`grid h-10 w-10 place-items-center rounded-full transition-all duration-300 ${
                    card.featured
                      ? "bg-brand text-white group-hover:scale-110"
                      : "bg-ink text-white group-hover:scale-110 group-hover:bg-brand"
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              {/* Studio 3D Render Anchored Bottom-Right (mix-blend-multiply removes studio white seamlessly) */}
              <Image
                src={card.image}
                alt={card.title}
                width={176}
                height={176}
                sizes="176px"
                className="why-3d-prop pointer-events-none absolute right-2 bottom-2 h-40 w-40 object-contain mix-blend-multiply transition-transform duration-500 will-change-transform group-hover:scale-105 sm:h-44 sm:w-44"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
