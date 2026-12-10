"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, MapPin, MessageCircle, X } from "lucide-react";
import { toast } from "sonner";
import { CONTACT_INFO, HERO_SLIDES } from "@/data/victoria";
import { WordSlideReveal } from "@/components/ui/MotionPrimitives";

const LOCATIONS = ["Palakkad", "Thrissur", "Ottapalam", "Irinjalakuda"];
const VILLA_TYPES = ["3 BHK Villa", "4 BHK Villa", "Premium Villa", "Not sure yet"];

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [location, setLocation] = useState("Palakkad");
  const [villaType, setVillaType] = useState("3 BHK Villa");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        if (stageRef.current) {
          gsap.fromTo(
            stageRef.current,
            { scale: 1, borderRadius: "32px" },
            {
              scale: 1.13,
              borderRadius: "8px",
              force3D: true,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 1.05,
              },
            }
          );
        }

        if (headerRef.current) {
          gsap.to(headerRef.current, {
            y: -54,
            opacity: 0.25,
            force3D: true,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "70% top",
              scrub: 1.05,
            },
          });
        }

        gsap.fromTo(
          ".hero-sketch-parallax",
          { y: 0, x: 0, scale: 1 },
          {
            y: -72,
            x: 28,
            scale: 1.08,
            force3D: true,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1.05,
            },
          }
        );

        gsap.to(".hero-scroll-cue", {
          opacity: 0,
          y: -24,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "35% top",
            scrub: 0.7,
          },
        });
      });

      gsap.fromTo(
        ".hero-portal-img",
        { scale: 1.07, yPercent: -2 },
        {
          scale: 1,
          yPercent: 3,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.05,
          },
        }
      );
    }, sectionRef);

    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => {
      mm.revert();
      ctx.revert();
      clearInterval(timer);
    };
  }, []);

  const handleQuickQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hello Victoria Realtors, I'm looking for a ${villaType} in ${location}.${
        phone ? ` Phone: ${phone}.` : ""
      } Please share details.`
    );
    window.open(
      `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${msg}`,
      "_blank",
      "noopener,noreferrer"
    );
    toast.success(`Opening WhatsApp for ${villaType} in ${location}`);
    setDrawerOpen(false);
  };

  const currentSlide = HERO_SLIDES[slideIdx];

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden bg-bg pt-20 pb-8 text-ink lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:pt-18 lg:pb-6"
    >
      {/* Background Architectural Wireframe Sketch Anchored to Upper-Right Showcase Shoulder */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="hero-sketch-parallax pointer-events-none absolute top-28 -right-8 z-0 hidden h-[340px] w-[520px] select-none will-change-transform lg:block lg:top-24 lg:right-2 lg:h-[380px] lg:w-[600px] xl:right-8"
      >
        <div className="relative h-full w-full [mask-image:radial-gradient(ellipse_78%_72%_at_65%_45%,black_32%,transparent_78%)]">
          <Image
            src="/img/hero-sketch-v2.jpg"
            alt=""
            fill
            priority
            sizes="600px"
            className="object-contain object-right opacity-[0.44] mix-blend-multiply"
          />
        </div>
      </motion.div>

      {/* Left Vertical Editorial Scroll Cue Leading to Next Section */}
      <div
        aria-hidden="true"
        className="hero-scroll-cue pointer-events-none absolute bottom-0 left-5 z-20 hidden flex-col items-center gap-3 xl:flex 2xl:left-10"
      >
        <span className="font-mono-num text-[10px] tracking-[0.22em] text-muted uppercase [writing-mode:vertical-rl] rotate-180">
          Scroll to explore
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        <span className="h-14 w-px bg-ink/15" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[88rem] px-4 sm:px-8 lg:px-12">
        {/* Asymmetric Architectural Editorial Header Lockup */}
        <div
          ref={headerRef}
          className="relative z-20 grid items-end gap-6 will-change-transform lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-2.5 sm:gap-3">
              <span className="h-px w-6 shrink-0 bg-brand sm:w-8" />
              <span className="font-mono-num text-[10px] font-semibold uppercase tracking-[0.13em] text-muted sm:text-[11px] sm:tracking-[0.2em]">
                Est. 2005 · Palakkad · Thrissur · Ottapalam
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-tight text-ink sm:text-5xl lg:text-[3.9rem]">
              <WordSlideReveal text="Kerala's Largest" className="block" />
              <span className="block">
                <span
                  style={{ fontFamily: "var(--font-editorial)" }}
                  className="text-[1.08em] font-normal italic text-brand"
                >
                  <WordSlideReveal text="Gated Community " delay={0.14} />
                </span>
                <WordSlideReveal text="Villas." delay={0.26} />
              </span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="max-w-md text-sm leading-relaxed text-muted sm:text-base"
            >
              Clear-title villa enclaves crafted over two decades for more than
              1,000 families across Kerala.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-5 sm:gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-xs font-semibold text-white shadow-[0_12px_28px_rgba(228,18,43,0.24)] transition hover:bg-brand-dark sm:gap-2 sm:px-7 sm:py-3 sm:text-sm"
              >
                Explore Communities
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
              </a>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex items-center rounded-full border border-ink/15 bg-surface px-5 py-2.5 text-xs font-semibold text-ink shadow-sm transition hover:border-ink hover:bg-ink hover:text-white sm:px-7 sm:py-3 sm:text-sm"
              >
                Request Quote
              </button>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Uncut Architectural Villa Showcase with Carved Corner Notches */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-7"
        >
          <div
            ref={stageRef}
            className="relative mx-auto h-[46vh] min-h-[340px] w-full max-w-[84rem] overflow-hidden rounded-[2rem] bg-ink ring-1 ring-ink/10 shadow-[0_28px_70px_rgba(20,20,20,0.14)] sm:h-[52vh] lg:h-[58vh]"
          >
            {/* Subtle Architectural Frame Spec Tag */}
            <div className="pointer-events-none absolute top-4 left-4 z-20 hidden items-center gap-2 rounded-full bg-ink/55 px-3.5 py-1.5 font-mono-num text-[10px] font-semibold tracking-[0.18em] text-white/90 uppercase backdrop-blur-md sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Elevation 0{slideIdx + 1} / 0{HERO_SLIDES.length}
            </div>
            <AnimatePresence mode="sync">
              <motion.div
                key={currentSlide.src}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  fill
                  priority
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 1344px"
                  className="hero-portal-img dslr-grade origin-bottom object-cover object-center will-change-transform"
                />
              </motion.div>
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="dslr-lens-vignette pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
            />

            {/* Bottom-Left Architectural Corner Notch for Project Info */}
            <div className="absolute bottom-0 left-0 z-20 max-w-[62%] rounded-tr-2xl bg-bg pt-2.5 pr-4 pb-2 pl-3 sm:max-w-none sm:rounded-tr-[1.75rem] sm:pt-4 sm:pr-8 sm:pb-3 sm:pl-5">
              <div className="truncate font-display text-sm font-bold text-ink sm:text-xl">
                {currentSlide.project}
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-[11px] text-muted sm:gap-1.5 sm:text-xs">
                <MapPin className="h-3 w-3 shrink-0 text-brand sm:h-3.5 sm:w-3.5" />
                <span className="truncate">{currentSlide.location}</span>
              </div>
            </div>

            {/* Slide Switcher (Top-Right Floating Pill on Mobile so WhatsApp FAB never overlaps; Bottom-Right Carved Notch on sm+) */}
            <div className="absolute top-3 right-3 z-20 sm:top-auto sm:right-0 sm:bottom-0 sm:rounded-tl-[1.75rem] sm:bg-bg sm:pt-3.5 sm:pr-4 sm:pb-3 sm:pl-5">
              <div className="flex items-center gap-0.5 rounded-full bg-surface/95 p-1 shadow-sm ring-1 ring-ink/8 backdrop-blur-md sm:gap-1 sm:bg-surface">
                {HERO_SLIDES.map((s, idx) => {
                  const active = idx === slideIdx;
                  return (
                    <button
                      key={s.src}
                      type="button"
                      aria-label={`Select ${s.project}`}
                      onClick={() => setSlideIdx(idx)}
                      className={`relative rounded-full px-2 py-1 font-mono-num text-[10px] font-bold transition sm:px-3 sm:py-1.5 sm:text-[11px] ${
                        active ? "text-white" : "text-ink/55 hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="heroSlideDock"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-brand"
                        />
                      )}
                      <span className="relative z-10">0{idx + 1}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Slide-Over Quote Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-md flex-col justify-between bg-surface p-7 text-ink shadow-2xl sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between border-b border-ink/10 pb-5">
                  <h2 className="font-display text-2xl font-bold text-ink">
                    Request a Quote
                  </h2>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close quote drawer"
                    className="grid h-10 w-10 place-items-center rounded-full bg-bg text-ink hover:bg-brand hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <form
                  id="quick-quote-form"
                  onSubmit={handleQuickQuote}
                  className="mt-7 space-y-5"
                >
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-muted">
                      Location
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {LOCATIONS.map((loc) => (
                        <button
                          key={loc}
                          type="button"
                          onClick={() => setLocation(loc)}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                            location === loc
                              ? "border-brand bg-brand text-white"
                              : "border-ink/12 bg-bg text-ink hover:border-ink/30"
                          }`}
                        >
                          {loc}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-muted">
                      Configuration
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {VILLA_TYPES.map((vt) => (
                        <button
                          key={vt}
                          type="button"
                          onClick={() => setVillaType(vt)}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                            villaType === vt
                              ? "border-ink bg-ink text-white"
                              : "border-ink/12 bg-bg text-ink hover:border-ink/30"
                          }`}
                        >
                          {vt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-muted">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-ink/12 bg-bg px-4 py-3 text-sm text-ink outline-none focus:border-brand"
                    />
                  </div>
                </form>
              </div>

              <button
                type="submit"
                form="quick-quote-form"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                <MessageCircle className="h-4 w-4" />
                Continue on WhatsApp
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
