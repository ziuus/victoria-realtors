"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { CONTACT_INFO, PROJECTS } from "@/data/victoria";
import { ScrollReveal } from "@/components/ui/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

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
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-field-reveal",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.065,
          ease: "power3.out",
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".contact-line-draw",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".contact-map-reveal",
        { clipPath: "inset(14% 0% 0% 0%)", scale: 1.06 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: ".contact-map-reveal",
            start: "top 92%",
            end: "top 45%",
            scrub: 1.1,
          },
        }
      );

      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          ".contact-left-parallax",
          { y: 24 },
          {
            y: -20,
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
          { y: 44 },
          {
            y: -28,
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

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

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
    `Hello Victoria Realtors,\nName: ${name || "Prospective Buyer"}\nPhone: ${
      phone || "Not provided"
    }\nEmail: ${email || "Not provided"}\nCommunity: ${project}\nNotes: ${
      notes || "Requesting floor plans & site visit."
    }`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`Callback requested for ${project}`, {
      description: "Our team will reach out shortly.",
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
    toast.info("Opening WhatsApp");
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative scroll-mt-20 overflow-x-clip bg-surface py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Clean Contact Info & Map */}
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
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Arrange a site visit or NRI video walkthrough with our team.
              </p>

              <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-4 py-4 transition hover:text-brand"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand" />
                  <span className="font-mono-num text-sm font-semibold text-ink">
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                </a>

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-4 py-4 transition hover:text-brand"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand" />
                  <span className="text-sm font-semibold text-ink">
                    {CONTACT_INFO.email}
                  </span>
                </a>

                <div className="flex items-start gap-4 py-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span className="text-sm leading-relaxed text-muted">
                    {CONTACT_INFO.address}
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <div className="contact-map-reveal overflow-hidden rounded-2xl border border-ink/10 bg-bg will-change-transform">
              <iframe
                title="Victoria Realtors Head Office Map"
                src={CONTACT_INFO.mapEmbed}
                className="h-52 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Minimal Enquiry Form */}
          <div className="contact-form-parallax will-change-transform lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-bg p-7 sm:p-11"
            >
              <h3 className="font-display text-2xl font-bold text-ink">
                Send an enquiry
              </h3>

              <div className="mt-8 grid gap-x-6 gap-y-6 sm:grid-cols-2">
                <div className="contact-field-reveal relative">
                  <label className="mb-1.5 block text-xs font-medium text-muted">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rajesh Nair"
                    className="peer w-full bg-transparent py-2.5 text-sm text-ink transition placeholder:text-muted/45 focus:outline-none"
                  />
                  <span className="contact-line-draw block h-px w-full origin-left bg-ink/15 transition-colors peer-focus:bg-brand" />
                </div>

                <div className="contact-field-reveal relative">
                  <label className="mb-1.5 block text-xs font-medium text-muted">
                    Phone / WhatsApp
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="peer w-full bg-transparent py-2.5 text-sm text-ink transition placeholder:text-muted/45 focus:outline-none"
                  />
                  <span className="contact-line-draw block h-px w-full origin-left bg-ink/15 transition-colors peer-focus:bg-brand" />
                </div>

                <div className="contact-field-reveal relative">
                  <label className="mb-1.5 block text-xs font-medium text-muted">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="peer w-full bg-transparent py-2.5 text-sm text-ink transition placeholder:text-muted/45 focus:outline-none"
                  />
                  <span className="contact-line-draw block h-px w-full origin-left bg-ink/15 transition-colors peer-focus:bg-brand" />
                </div>

                <div className="contact-field-reveal relative">
                  <label className="mb-1.5 block text-xs font-medium text-muted">
                    Community
                  </label>
                  <select
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    className="peer w-full bg-transparent py-2.5 text-sm font-medium text-ink transition focus:outline-none"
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
                  <span className="contact-line-draw block h-px w-full origin-left bg-ink/15 transition-colors peer-focus:bg-brand" />
                </div>

                <div className="contact-field-reveal relative sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-muted">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred 3 BHK / 4 BHK villa or site visit date..."
                    className="peer w-full resize-none bg-transparent py-2.5 text-sm text-ink transition placeholder:text-muted/45 focus:outline-none"
                  />
                  <span className="contact-line-draw block h-px w-full origin-left bg-ink/15 transition-colors peer-focus:bg-brand" />
                </div>
              </div>

              <div className="contact-field-reveal mt-9 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
                >
                  <Send className="h-4 w-4" />
                  Request Callback
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-surface px-7 py-3.5 text-sm font-semibold text-ink transition hover:border-ink hover:bg-ink hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
