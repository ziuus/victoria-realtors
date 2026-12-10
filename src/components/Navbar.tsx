"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";
import { CONTACT_INFO } from "@/data/victoria";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why" },
  { label: "Journey", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "EMI", href: "#emi" },
  { label: "Blogs", href: "#blogs" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-400 ${
          scrolled
            ? "border-b border-ink/8 bg-bg/92 py-3 shadow-[0_8px_30px_rgba(20,20,20,0.06)] backdrop-blur-xl"
            : "bg-bg/80 py-4 backdrop-blur-md lg:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-14">
          <a
            href="#top"
            aria-label="Victoria Realtors home"
            className="group flex items-center gap-3"
          >
            <Image
              src="/logo-icon.png"
              alt="Victoria Realtors"
              width={44}
              height={44}
              priority
              className="h-9 w-auto transition-transform duration-300 group-hover:scale-105 sm:h-10"
            />
            <span className="leading-none">
              <span className="block font-head text-xl font-bold tracking-[0.14em] text-ink sm:text-2xl">
                VICTORIA
              </span>
              <span className="mt-1 block text-[9px] font-bold tracking-[0.48em] text-brand sm:text-[10px]">
                REALTORS
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-[14px] font-semibold xl:flex 2xl:gap-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative whitespace-nowrap py-2 text-ink/75 transition-colors hover:text-ink"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded bg-brand transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="hidden items-center md:flex">
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-9 w-9 place-items-center rounded-full text-ink/70 transition hover:bg-ink/8 hover:text-brand"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5.5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <span className="mx-1 h-4 w-px bg-ink/15" />
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label="Email Victoria Realtors"
                className="grid h-9 w-9 place-items-center rounded-full text-ink/70 transition hover:bg-ink/8 hover:text-brand"
              >
                <Mail className="h-4 w-4" />
              </a>
              <span className="mx-1 h-4 w-px bg-ink/15" />
              <a
                href={CONTACT_INFO.phoneHref}
                aria-label="Call Victoria Realtors"
                className="grid h-9 w-9 place-items-center rounded-full text-ink/70 transition hover:bg-ink/8 hover:text-brand"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>

            <a
              href="#contact"
              className="group ml-2 hidden items-center gap-3 whitespace-nowrap rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white transition hover:bg-brand sm:flex"
            >
              Get a quote
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-ink/8 xl:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm xl:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-bg p-7 text-ink shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-ink/10 pb-5">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/logo-icon.png"
                      alt="Victoria Realtors"
                      width={36}
                      height={36}
                      className="h-8 w-auto"
                    />
                    <span className="font-head text-lg font-bold tracking-[0.12em]">
                      VICTORIA
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="grid h-10 w-10 place-items-center rounded-full bg-ink/5 text-ink hover:bg-brand hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-8 flex flex-col gap-2">
                  {NAV_LINKS.map((link, idx) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-semibold text-ink transition hover:bg-tint hover:text-brand"
                    >
                      <span>{link.label}</span>
                      <span className="font-mono-num text-xs text-muted">
                        0{idx + 1}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-ink/10 pt-5">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-3 text-sm font-semibold text-ink"
                >
                  <Phone className="h-4 w-4 text-brand" />
                  {CONTACT_INFO.phoneDisplay}
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-3 text-sm text-muted"
                >
                  <Mail className="h-4 w-4 text-brand" />
                  {CONTACT_INFO.email}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
