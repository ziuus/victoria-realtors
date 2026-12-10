"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "@/data/victoria";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-cta-parallax",
        { y: 54, scale: 0.95 },
        {
          y: 0,
          scale: 1,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "top 60%",
            scrub: 0.85,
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
    <footer ref={footerRef} className="relative overflow-x-clip bg-ink pt-16 pb-10 text-white">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
        {/* Top Banner CTA */}
        <div className="footer-cta-parallax flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-white/12 bg-white/[0.04] p-7 will-change-transform sm:flex-row sm:items-center sm:p-10">
          <div>
            <span className="font-mono-num text-xs font-semibold uppercase tracking-[0.22em] text-brand">
              Ready to find your villa?
            </span>
            <h2 className="mt-2 font-head text-2xl font-bold text-white sm:text-4xl">
              Building trust, brick by brick.
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Get a free callback
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Links Grid */}
        <div className="mt-14 grid gap-10 border-b border-white/12 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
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
                <div className="text-[9px] tracking-[0.45em] text-white/60">
                  REALTORS
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/65">
              Kerala&apos;s largest gated community villa developer across
              Palakkad, Thrissur, and Ottapalam.
            </p>
          </div>

          <div>
            <h3 className="font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#about" className="hover:text-brand">
                  About
                </a>
              </li>
              <li>
                <a href="#why" className="hover:text-brand">
                  Why Us
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-brand">
                  Your Journey
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-brand">
                  Projects
                </a>
              </li>
              <li>
                <a href="#emi" className="hover:text-brand">
                  EMI Calculator
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a href={CONTACT_INFO.phoneHref} className="hover:text-brand">
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-brand"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="text-xs leading-relaxed text-white/60">
                {CONTACT_INFO.address}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Follow
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href={CONTACT_INFO.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a href="#blogs" className="hover:text-brand">
                  Stories &amp; Guides
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-white/55">
          <p>
            © 2026 Victoria Realtors, a unit of Dharmic Living Pvt. Limited.
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/80 transition hover:border-brand hover:text-white"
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
