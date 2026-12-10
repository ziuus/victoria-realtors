"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  CalendarCheck,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Video,
} from "lucide-react";
import { toast } from "sonner";
import { CONTACT_INFO, PROJECTS } from "@/data/victoria";
import { ScrollReveal } from "@/components/ui/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const VISIT_MODES = [
  { id: "Site Visit", label: "Site Visit", icon: CalendarCheck },
  { id: "NRI Video Tour", label: "NRI Video Tour", icon: Video },
  { id: "Cost Sheet", label: "Cost Sheet", icon: FileText },
] as const;

const VILLA_CONFIGS = [
  "3 BHK Villa",
  "4 BHK Villa",
  "Ready-to-Move",
  "Custom Plot + Villa",
] as const;

export default function ContactSection({
  selectedProject,
  onSelectProject,
}: {
  selectedProject?: string;
  onSelectProject?: (project: string) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const ongoingOptions = PROJECTS.filter((p) => p.status === "Ongoing").map(
    (p) => `${p.name}, ${p.area}`
  );

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.fromTo(
        ".contact-left-parallax",
        { y: 28 },
        {
          y: -24,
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
      gsap.fromTo(
        ".contact-map-parallax",
        { scale: 0.95 },
        {
          scale: 1.02,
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
      gsap.fromTo(
        ".contact-form-parallax",
        { y: 54 },
        {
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
    });
    return () => mm.revert();
  }, []);

  const [visitMode, setVisitMode] =
    useState<(typeof VISIT_MODES)[number]["id"]>("Site Visit");
  const [villaConfig, setVillaConfig] =
    useState<(typeof VILLA_CONFIGS)[number]>("3 BHK Villa");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [localProject, setLocalProject] = useState(
    ongoingOptions[0] || "Victoria Sowbarnika, Kannadi"
  );
  const [notes, setNotes] = useState("");

  const project = selectedProject || localProject;
  const setProject = (val: string) => {
    setLocalProject(val);
    onSelectProject?.(val);
  };

  const buildMessage = () =>
    `Hello Victoria Realtors,\nEnquiry Type: ${visitMode}\nConfiguration: ${villaConfig}\nCommunity: ${project}\nName: ${
      name || "Prospective Buyer"
    }\nPhone: ${phone || "Not provided"}\nEmail: ${
      email || "Not provided"
    }\nNotes: ${notes || "Requesting floor plans & schedule."}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`${visitMode} requested for ${project}`, {
      description: `${villaConfig} · Our advisor will call within 2 hours.`,
    });
    setName("");
    setPhone("");
    setEmail("");
    setNotes("");
  };

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
        buildMessage()
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
    toast.info("Opening WhatsApp with your enquiry brief");
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative scroll-mt-20 overflow-x-clip bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Contact & Map Card */}
          <div className="contact-left-parallax flex flex-col justify-between gap-8 will-change-transform lg:col-span-5">
            <ScrollReveal>
              <span className="inline-flex items-center rounded-full border border-ink/10 bg-bg px-3.5 py-1 text-xs font-medium text-ink">
                Enquiry &amp; Visit
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold leading-[1.04] tracking-tight text-ink sm:text-5xl">
                Let&apos;s find{" "}
                <span
                  style={{ fontFamily: "var(--font-editorial)" }}
                  className="text-[1.08em] font-normal italic text-brand"
                >
                  your villa.
                </span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                Book a private community walkthrough, schedule a live NRI video
                tour, or request an itemised cost sheet.
              </p>

              <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="group flex items-center justify-between gap-4 py-4 transition hover:text-brand"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-bg text-brand transition group-hover:bg-brand group-hover:text-white">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs text-muted">Direct Advisor</div>
                      <div className="font-mono-num text-sm font-bold text-ink">
                        {CONTACT_INFO.phoneDisplay}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                </a>

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="group flex items-center justify-between gap-4 py-4 transition hover:text-brand"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-bg text-brand transition group-hover:bg-brand group-hover:text-white">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs text-muted">Email Desk</div>
                      <div className="text-sm font-bold text-ink">
                        {CONTACT_INFO.email}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                </a>

                <div className="flex items-start gap-4 py-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-bg text-brand">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-xs text-muted">Head Office</div>
                    <div className="text-sm font-medium leading-relaxed text-ink">
                      {CONTACT_INFO.address}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <div className="contact-map-parallax relative overflow-hidden rounded-[1.75rem] border border-ink/10 bg-bg shadow-[0_14px_40px_rgba(20,20,20,0.06)] will-change-transform">
              <iframe
                title="Victoria Realtors Head Office Map"
                src={CONTACT_INFO.mapEmbed}
                className="h-56 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-2 rounded-full bg-surface/95 px-3 py-1 font-mono-num text-[10px] font-bold uppercase tracking-wider text-ink shadow-sm backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                Palakkad HQ
              </div>
            </div>
          </div>

          {/* Right: Interactive Consultation Studio */}
          <div className="contact-form-parallax will-change-transform lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-[2.25rem] border border-ink/10 bg-bg p-6 shadow-[0_24px_60px_rgba(20,20,20,0.05)] sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-6">
                <div>
                  <span className="font-mono-num text-[11px] font-bold uppercase tracking-[0.18em] text-brand">
                    Private Consultation
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
                    Tailor your enquiry
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 font-mono-num text-[11px] font-semibold text-muted ring-1 ring-ink/8">
                  <span className="h-2 w-2 rounded-full bg-[#25D366]" />
                  Avg. reply under 2 hrs
                </span>
              </div>

              {/* Step 1: Interactive Visit Mode Pills */}
              <div className="mt-6">
                <label className="mb-2.5 block font-mono-num text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                  01 · Consultation Mode
                </label>
                <div className="grid grid-cols-1 gap-2 rounded-2xl bg-surface p-1.5 ring-1 ring-ink/8 sm:grid-cols-3">
                  {VISIT_MODES.map((mode) => {
                    const Icon = mode.icon;
                    const active = visitMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setVisitMode(mode.id)}
                        className={`relative flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                          active ? "text-white" : "text-ink/70 hover:text-ink"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="contactVisitModePill"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-xl bg-ink"
                          />
                        )}
                        <Icon className="relative z-10 h-4 w-4 shrink-0" />
                        <span className="relative z-10">{mode.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Interactive Villa Configuration Chips */}
              <div className="mt-6">
                <label className="mb-2.5 block font-mono-num text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                  02 · Preferred Configuration
                </label>
                <div className="flex flex-wrap gap-2">
                  {VILLA_CONFIGS.map((cfg) => {
                    const active = villaConfig === cfg;
                    return (
                      <button
                        key={cfg}
                        type="button"
                        onClick={() => setVillaConfig(cfg)}
                        className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                          active
                            ? "bg-brand text-white shadow-[0_8px_20px_rgba(228,18,43,0.22)]"
                            : "border border-ink/12 bg-surface text-ink/75 hover:border-ink/30 hover:text-ink"
                        }`}
                      >
                        {cfg}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Contact Details */}
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block font-mono-num text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rajesh Nair"
                    className="w-full rounded-xl border border-ink/12 bg-surface px-4 py-3.5 text-sm text-ink transition placeholder:text-muted/55 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-mono-num text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Phone / WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-ink/12 bg-surface px-4 py-3.5 text-sm text-ink transition placeholder:text-muted/55 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-mono-num text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-ink/12 bg-surface px-4 py-3.5 text-sm text-ink transition placeholder:text-muted/55 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-mono-num text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Community
                  </label>
                  <select
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    className="w-full rounded-xl border border-ink/12 bg-surface px-4 py-3.5 text-sm font-medium text-ink transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                  >
                    {ongoingOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                    {selectedProject &&
                      !ongoingOptions.includes(selectedProject) && (
                        <option value={selectedProject}>
                          {selectedProject}
                        </option>
                      )}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block font-mono-num text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Notes or Preferred Visit Date
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your budget range, NRI timezone, or preferred weekend for a visit..."
                    className="w-full rounded-xl border border-ink/12 bg-surface px-4 py-3.5 text-sm text-ink transition placeholder:text-muted/55 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                  />
                </div>
              </div>

              {/* Live Brief Summary + Actions */}
              <div className="mt-6 rounded-2xl border border-ink/8 bg-surface px-4 py-3 text-xs text-muted">
                <span className="font-mono-num font-bold uppercase tracking-wider text-ink">
                  Brief:
                </span>{" "}
                {visitMode} · {villaConfig} ·{" "}
                <span className="font-semibold text-brand">{project}</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(228,18,43,0.24)] transition hover:bg-brand-dark sm:flex-initial"
                >
                  <Send className="h-4 w-4" />
                  Confirm {visitMode}
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-white transition hover:bg-ink/90 sm:flex-initial"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  Send on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
