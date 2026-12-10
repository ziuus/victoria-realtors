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
    mm.add("(min-width: 1024px)", () => {
      gsap.fromTo(
        ".contact-left-parallax",
        { y: 34 },
        {
          y: -28,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.85,
          },
        }
      );
      gsap.fromTo(
        ".contact-map-parallax",
        { scale: 0.92 },
        {
          scale: 1.03,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.85,
          },
        }
      );
      gsap.fromTo(
        ".contact-form-parallax",
        { y: 74 },
        {
          y: -52,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.85,
          },
        }
      );
    });
    return () => mm.revert();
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
    }\nEmail: ${email || "Not provided"}\nProject: ${project}\nNotes: ${
      notes || "Requesting floor plans & site visit."
    }`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`Callback requested for ${project}`, {
      description: "Our relationship team will reach out within 2 hours.",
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
    toast.info("Opening WhatsApp with your enquiry details");
  };

  return (
    <section ref={sectionRef} id="contact" className="relative scroll-mt-20 overflow-x-clip bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Contact Channels & Map */}
          <div className="contact-left-parallax flex flex-col justify-between gap-8 will-change-transform lg:col-span-5">
            <ScrollReveal>
              <span className="inline-flex items-center rounded-full border border-ink/10 bg-bg px-3.5 py-1 text-xs font-medium text-ink">
                Enquiry &amp; Visit
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">
                Let&apos;s find{" "}
                <span className="text-brand">your villa.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Arrange a site visit or NRI video walkthrough with our team.
              </p>

              <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-4 py-4 transition hover:text-brand"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand" />
                  <div>
                    <div className="text-xs text-muted">Call or WhatsApp</div>
                    <div className="font-mono-num text-sm font-bold text-ink">
                      {CONTACT_INFO.phoneDisplay}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-4 py-4 transition hover:text-brand"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand" />
                  <div>
                    <div className="text-xs text-muted">Email</div>
                    <div className="text-sm font-bold text-ink">
                      {CONTACT_INFO.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-4 py-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <div>
                    <div className="text-xs text-muted">Head Office</div>
                    <div className="text-sm font-medium text-ink">
                      {CONTACT_INFO.address}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <div className="contact-map-parallax overflow-hidden rounded-[1.5rem] border border-ink/10 bg-bg will-change-transform">
              <iframe
                title="Victoria Realtors Head Office Map"
                src={CONTACT_INFO.mapEmbed}
                className="h-52 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="contact-form-parallax will-change-transform lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-[2rem] border border-ink/10 bg-bg p-7 sm:p-10"
            >
              <h3 className="font-display text-2xl font-bold text-ink">
                Request a call back
              </h3>
              <p className="mt-1 text-sm text-muted">
                Choose your preferred community and share your contact details.
              </p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rajesh Nair"
                    className="w-full rounded-xl border border-ink/15 bg-surface px-4 py-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-brand focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted">
                    Phone / WhatsApp
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-ink/15 bg-surface px-4 py-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-brand focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-ink/15 bg-surface px-4 py-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-brand focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted">
                    Community
                  </label>
                  <select
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    className="w-full rounded-xl border border-ink/15 bg-surface px-4 py-3.5 text-sm font-medium text-ink focus:border-brand focus:outline-none"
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
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted">
                    Message / Visit Preference
                  </label>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your preferred villa configuration, budget, or site visit date..."
                    className="w-full rounded-xl border border-ink/15 bg-surface px-4 py-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-brand focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 text-sm font-semibold text-white transition hover:bg-brand-dark sm:flex-initial"
                >
                  <Send className="h-4 w-4" />
                  Request a call back
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white transition hover:bg-ink/90 sm:flex-initial"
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
