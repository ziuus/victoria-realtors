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
  const stageRef = useRef<HTMLDivElement>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [location, setLocation] = useState("Palakkad");
  const [villaType, setVillaType] = useState("3 BHK Villa");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (!sectionRef.current || !stageRef.current) return;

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
        stageRef.current,
        { scale: 0.985, y: 0 },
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
          scale: 1.04,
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
      className="relative overflow-hidden bg-bg pt-20 pb-8 text-ink lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:pt-18 lg:pb-6"
    >
      <div className="mx-auto w-full max-w-[88rem] px-4 sm:px-8 lg:px-12">
        {/* Compact Centered Header Lockup */}
        <div className="relative z-20 mx-auto max-w-4xl text-center">
          <h1 className="font-display text-4xl font-bold leading-[1.02] text-ink sm:text-5xl lg:text-[3.85rem]">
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
            className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted sm:text-base"
          >
            Over 20 years and 1,000+ families across Palakkad, Ottapalam, and
            Thrissur.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-3.5"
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
              className="inline-flex items-center rounded-full border border-ink/15 bg-surface px-7 py-3 text-sm font-semibold text-ink shadow-sm transition hover:border-ink hover:bg-ink hover:text-white"
            >
              Request Quote
            </button>
          </motion.div>
        </div>

        {/* Full-Width Uncut Architectural Villa Showcase with Carved Corner Notches */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6"
        >
          <div
            ref={stageRef}
            className="relative mx-auto h-[46vh] min-h-[340px] w-full max-w-[84rem] overflow-hidden rounded-[2rem] bg-ink shadow-[0_28px_70px_rgba(20,20,20,0.14)] sm:h-[52vh] lg:h-[58vh]"
          >
            <AnimatePresence mode="sync">
              <motion.img
                key={currentSlide.src}
                src={currentSlide.src}
                alt={currentSlide.alt}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                className="hero-portal-img absolute inset-0 h-full w-full origin-bottom object-cover object-center"
              />
            </AnimatePresence>

            {/* Bottom-Left Architectural Corner Notch for Project Info */}
            <div className="absolute bottom-0 left-0 z-20 rounded-tr-[1.75rem] bg-bg pt-3.5 pr-6 pb-2.5 pl-4 sm:pt-4 sm:pr-8 sm:pb-3 sm:pl-5">
              <div className="font-display text-base font-bold text-ink sm:text-xl">
                {currentSlide.project}
              </div>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                <MapPin className="h-3.5 w-3.5 text-brand" />
                {currentSlide.location}
              </div>
            </div>

            {/* Bottom-Right Architectural Corner Notch for Slide Switcher */}
            <div className="absolute right-0 bottom-0 z-20 rounded-tl-[1.75rem] bg-bg pt-3 pr-3 pb-2.5 pl-4 sm:pt-3.5 sm:pr-4 sm:pb-3 sm:pl-5">
              <div className="flex items-center gap-1 rounded-full bg-surface p-1 shadow-sm ring-1 ring-ink/8">
                {HERO_SLIDES.map((s, idx) => {
                  const active = idx === slideIdx;
                  return (
                    <button
                      key={s.src}
                      type="button"
                      aria-label={`Select ${s.project}`}
                      onClick={() => setSlideIdx(idx)}
                      className={`relative rounded-full px-3 py-1.5 font-mono-num text-[11px] font-bold transition ${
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
