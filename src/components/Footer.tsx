"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "@/data/victoria";

gsap.registerPlugin(ScrollTrigger);

const FOOTER_LINKS = [
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why" },
  { label: "Journey", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "EMI Calculator", href: "#emi" },
  { label: "Journal", href: "#blogs" },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-cta-parallax",
        { y: 36 },
        {
          y: 0,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "top 55%",
            scrub: 1.1,
          },
        }
      );

      gsap.fromTo(
        ".footer-wordmark-parallax",
        { y: 42, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
            end: "bottom bottom",
            scrub: 1.1,
          },
        }
      );
    }, footerRef);
    return () => ctx.revert();
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-x-clip rounded-t-[2.5rem] bg-ink pt-16 pb-8 text-white sm:pt-20"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
        {/* Top Editorial CTA Row */}
        <div className="footer-cta-parallax flex flex-col justify-between gap-8 border-b border-white/10 pb-12 will-change-transform lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-brand" />
              <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
                Start Your Chapter
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl">
              Ready to walk{" "}
              <span
                style={{ fontFamily: "var(--font-editorial)" }}
                className="text-[1.08em] font-normal italic text-brand"
              >
                your future plot?
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(228,18,43,0.3)] transition hover:bg-brand-dark"
            >
              Book a Site Visit
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center rounded-full border border-white/15 px-6 py-3.5 font-mono-num text-xs font-semibold text-white/85 transition hover:border-white/40 hover:text-white"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Clean 3-Column Architectural Index */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo-icon.png"
                alt="Victoria Realtors"
                width={40}
                height={40}
                className="h-9 w-auto"
              />
              <div>
                <div className="font-head text-lg font-bold tracking-[0.14em]">
                  VICTORIA
                </div>
                <div className="text-[9px] tracking-[0.45em] text-white/55">
                  REALTORS
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Clear-title gated villa communities across Palakkad, Thrissur, and
              Ottapalam since 2005.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-4">
            <div className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Navigation
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-white/80">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-brand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Office & Social Column */}
          <div className="lg:col-span-4">
            <div className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Head Office
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              {CONTACT_INFO.address}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-5 text-xs font-semibold text-white/75">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="transition-colors hover:text-brand"
              >
                {CONTACT_INFO.email}
              </a>
              <span className="text-white/25">·</span>
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-brand"
              >
                Instagram
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Architectural Display Wordmark */}
        <div
          aria-hidden="true"
          className="footer-wordmark-parallax mt-12 select-none overflow-hidden text-center will-change-transform"
        >
          <span className="block font-head text-[15vw] font-bold leading-[0.82] tracking-[-0.04em] text-white/[0.045] sm:text-[13vw] lg:text-[11.5rem]">
            VICTORIA
          </span>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 pr-16 text-xs text-white/50 sm:pr-20">
          <p>
            © 2026 Victoria Realtors, a unit of Dharmic Living Pvt. Limited.
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/80 transition hover:border-brand hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Floating WhatsApp Quick Action */}
      <a
        href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
          "Hello Victoria Realtors, I would like to know more about your gated community villas."
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-5 bottom-5 z-40 grid h-13 w-13 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_rgba(37,211,102,0.45)] transition hover:scale-110 sm:right-7 sm:bottom-7"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </footer>
  );
}
