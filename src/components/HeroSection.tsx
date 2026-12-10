"use client";

import { useEffect, useRef, useState } from "react";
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
  const portalRef = useRef<HTMLDivElement>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [location, setLocation] = useState("Palakkad");
  const [villaType, setVillaType] = useState("3 BHK Villa");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (!sectionRef.current || !portalRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=480",
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        portalRef.current,
        { scale: 0.98, y: 0 },
        {
          scale: 1.015,
          y: -16,
          duration: 1,
          ease: "power2.inOut",
        },
        0
      ).to(
        ".hero-portal-img",
        {
          scale: 1.03,
          duration: 1,
          ease: "none",
        },
        0
      );

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => {
      mm.revert();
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
      className="relative overflow-hidden bg-bg pt-22 pb-8 text-ink lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:pt-20 lg:pb-8"
    >
      {/* High-Visibility Architectural Villa ClipPath (1000x500 -> leaves 92%+ photo uncropped) */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="luxury-villa-frame" clipPathUnits="objectBoundingBox">
            <path d="
              M 0.010 0.140
              L 0.215 0.140
              L 0.215 0.112
              L 0.195 0.112
              L 0.470 0.016
              L 0.735 0.112
              L 0.735 0.072
              L 0.990 0.072
              L 0.990 0.104
              L 0.972 0.104
              L 0.972 0.990
              L 0.028 0.990
              L 0.028 0.172
              L 0.010 0.172
              Z
            " />
          </clipPath>
        </defs>
      </svg>

      <div className="mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-14">
        {/* Calm, Clutter-Free Hero Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-display text-4xl font-bold leading-[1.03] text-ink sm:text-6xl lg:text-[4.25rem]">
            <WordSlideReveal text="Kerala's Largest" className="block" />
            <span className="block">
              <span className="text-brand">
                <WordSlideReveal text="Gated Community " delay={0.14} />
              </span>
              <WordSlideReveal text="Villas." delay={0.26} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base"
          >
            Over 20 years and 1,000+ families across Palakkad, Ottapalam, and
            Thrissur.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(228,18,43,0.24)] transition hover:bg-brand-dark"
            >
              Explore Communities
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center rounded-full border border-ink/15 bg-surface px-7 py-3 text-sm font-semibold text-ink transition hover:border-ink hover:bg-ink hover:text-white"
            >
              Request Quote
            </button>
          </motion.div>
        </div>

        {/* Clean Architectural Villa Silhouette Photo Frame (16:9 full house visibility) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-5"
        >
          <div
            ref={portalRef}
            className="relative mx-auto max-w-[60rem] drop-shadow-[0_28px_60px_rgba(20,20,20,0.16)]"
          >
            <div
              style={{ clipPath: "url(#luxury-villa-frame)" }}
              className="relative aspect-[16/8.6] w-full overflow-hidden bg-ink"
            >
              <AnimatePresence mode="sync">
                <motion.img
                  key={currentSlide.src}
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className="hero-portal-img absolute inset-0 h-full w-full origin-bottom object-cover object-center"
                />
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* Precision Architectural Villa Structural Framing & Detailing Overlay */}
              <svg
                viewBox="0 0 1000 500"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
              >
                {/* Crisp Outer Architectural Wall/Roof Molding */}
                <path
                  d="M 10 70 L 215 70 L 215 56 L 195 56 L 470 8 L 735 56 L 735 36 L 990 36 L 990 52 L 972 52 L 972 495 L 28 495 L 28 86 L 10 86 Z"
                  fill="none"
                  stroke="rgba(255,255,255,0.9)"
                  strokeWidth="4"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Crimson Architectural Gable Ridge Accent */}
                <polyline
                  points="195,56 470,8 735,56"
                  fill="none"
                  stroke="#e4122b"
                  strokeWidth="4.5"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Left Wing Roof Overhang Fascia Line & Corner Bay Pillar */}
                <line
                  x1="10"
                  y1="86"
                  x2="215"
                  y2="86"
                  stroke="rgba(255,255,255,0.85)"
                  strokeWidth="2.5"
                  vectorEffect="non-scaling-stroke"
                />
                <line
                  x1="44"
                  y1="86"
                  x2="44"
                  y2="495"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Central Bay Architectural Framing Mullions */}
                <line
                  x1="215"
                  y1="56"
                  x2="735"
                  y2="56"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.2"
                  vectorEffect="non-scaling-stroke"
                />
                <line
                  x1="215"
                  y1="56"
                  x2="215"
                  y2="495"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
                <line
                  x1="735"
                  y1="36"
                  x2="735"
                  y2="495"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Right Cantilevered Terrace Soffit & Subtle Louver Ticks */}
                <line
                  x1="735"
                  y1="52"
                  x2="990"
                  y2="52"
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="2.5"
                  vectorEffect="non-scaling-stroke"
                />
                <line
                  x1="956"
                  y1="52"
                  x2="956"
                  y2="495"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Delicate Crimson Plinth Accent at Ground Level */}
                <line
                  x1="28"
                  y1="494"
                  x2="215"
                  y2="494"
                  stroke="#e4122b"
                  strokeWidth="4"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              <div className="absolute right-[5%] bottom-5 left-[5%] z-20 flex flex-wrap items-end justify-between gap-4 sm:bottom-7">
                <div className="text-white">
                  <div className="font-display text-lg font-bold sm:text-xl">
                    {currentSlide.project}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-white/75">
                    <MapPin className="h-3.5 w-3.5 text-brand" />
                    {currentSlide.location}
                  </div>
                </div>

                <div className="flex items-center gap-1 rounded-full border border-white/20 bg-black/50 p-1.5 backdrop-blur-xl">
                  {HERO_SLIDES.map((s, idx) => {
                    const active = idx === slideIdx;
                    return (
                      <button
                        key={s.src}
                        type="button"
                        aria-label={`Select ${s.project}`}
                        onClick={() => setSlideIdx(idx)}
                        className={`relative rounded-full px-3 py-1.5 font-mono-num text-[11px] font-bold transition ${
                          active ? "text-white" : "text-white/65 hover:text-white"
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
