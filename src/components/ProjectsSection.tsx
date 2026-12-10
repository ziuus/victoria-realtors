"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  LayoutGrid,
  MapPin,
  Rows3,
  X,
} from "lucide-react";
import { PROJECTS, Project } from "@/data/victoria";
import { ScrollReveal, SpotlightCard } from "@/components/ui/MotionPrimitives";

const FILTERS = [
  "All",
  "Ongoing",
  "Palakkad",
  "Ottapalam",
  "Thrissur",
  "Sold out",
] as const;

type FilterType = (typeof FILTERS)[number];

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsSection({
  onSelectProjectForEnquiry,
}: {
  onSelectProjectForEnquiry?: (projectLabel: string) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<FilterType>("All");
  const [viewMode, setViewMode] = useState<"carousel" | "grid">("carousel");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });

  const filtered = useMemo(() => {
    if (filter === "All") return PROJECTS;
    if (filter === "Ongoing" || filter === "Sold out") {
      return PROJECTS.filter((p) => p.status === filter);
    }
    return PROJECTS.filter((p) => p.district === filter);
  }, [filter]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-curtain",
        { clipPath: "inset(0% 0% 100% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".projects-stage-parallax",
        { y: 50 },
        {
          y: -40,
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

      gsap.utils.toArray<HTMLElement>(".project-card-parallax").forEach((card, idx) => {
        const shift = idx % 2 === 0 ? 22 : 54;
        gsap.fromTo(
          card,
          { y: shift },
          {
            y: -shift,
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

      gsap.utils.toArray<HTMLElement>(".project-img-parallax").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -8 },
          {
            yPercent: 8,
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
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    emblaApi?.reInit();
    emblaApi?.scrollTo(0);
  }, [filter, viewMode, emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const handleEnquire = (project: Project) => {
    setActiveProject(null);
    onSelectProjectForEnquiry?.(`${project.name}, ${project.area}`);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} id="projects" className="relative scroll-mt-20 overflow-x-clip bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-ink/10 bg-bg px-3.5 py-1 text-xs font-medium text-ink">
              Our Communities
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">
              Signature gated{" "}
              <span className="text-brand">villa communities.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-full border border-ink/12 bg-bg p-1">
              <button
                type="button"
                onClick={() => setViewMode("carousel")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  viewMode === "carousel"
                    ? "bg-ink text-white"
                    : "text-muted hover:text-ink"
                }`}
              >
                <Rows3 className="h-3.5 w-3.5" />
                Drag Gallery
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  viewMode === "grid"
                    ? "bg-ink text-white"
                    : "text-muted hover:text-ink"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                All ({filtered.length})
              </button>
            </div>

            {viewMode === "carousel" && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={scrollPrev}
                  aria-label="Scroll left"
                  className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-bg text-ink transition hover:border-ink hover:bg-ink hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={scrollNext}
                  aria-label="Scroll right"
                  className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-bg text-ink transition hover:border-ink hover:bg-ink hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </ScrollReveal>

        {/* Filter Bar */}
        <div className="mt-7 flex flex-wrap items-center gap-2 pb-4">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-5 py-2 text-xs font-semibold transition sm:text-sm ${
                  active ? "text-white" : "text-ink/70 hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-brand"
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            );
          })}
        </div>

        {/* Embla Drag Carousel or Grid */}
        <div className="projects-stage-parallax will-change-transform">
        {viewMode === "carousel" ? (
          <ScrollReveal delay={0.1}>
          <div ref={emblaRef} className="mt-10 cursor-grab overflow-hidden active:cursor-grabbing">
            <div className="flex gap-6">
              {filtered.map((project) => (
                <div
                  key={project.id}
                  className="min-w-0 flex-[0_0_84%] sm:flex-[0_0_360px] lg:flex-[0_0_380px]"
                >
                  <ProjectCard
                    project={project}
                    onOpen={() => setActiveProject(project)}
                  />
                </div>
              ))}
            </div>
          </div>
          </ScrollReveal>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={() => setActiveProject(project)}
              />
            ))}
          </div>
        )}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-ink/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] bg-surface text-ink shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-ink/80 text-white hover:bg-brand"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/9] bg-ink">
                <Image
                  src={activeProject.image}
                  alt={activeProject.name}
                  fill
                  quality={95}
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="dslr-grade object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 flex items-center gap-2">
                  <span className="rounded-full bg-brand px-3.5 py-1 text-xs font-bold uppercase text-white">
                    {activeProject.status}
                  </span>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    {activeProject.type}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold sm:text-3xl">
                      {activeProject.name}
                    </h3>
                    <div className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                      <MapPin className="h-4 w-4 text-brand" />
                      {activeProject.area}, {activeProject.district}
                    </div>
                  </div>
                  {activeProject.sqft && (
                    <div className="text-right">
                      <div className="text-[11px] font-semibold uppercase text-muted">
                        Villa Size
                      </div>
                      <div className="font-mono-num text-sm font-bold text-ink">
                        {activeProject.sqft}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
                  {activeProject.highlights.map((hl) => (
                    <div
                      key={hl}
                      className="flex items-center gap-2 rounded-xl border border-ink/10 bg-bg px-3.5 py-2.5 text-xs font-semibold"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-brand" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5">
                  <div>
                    <div className="text-xs text-muted">Pricing</div>
                    <div className="font-head text-base font-bold">
                      {activeProject.price}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleEnquire(activeProject)}
                    className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
                  >
                    Enquire about this project
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <SpotlightCard
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className="project-card-parallax group flex h-full flex-col rounded-2xl bg-bg shadow-[0_8px_28px_rgba(20,20,20,0.04)] will-change-transform transition-shadow duration-300 hover:shadow-[0_20px_48px_rgba(20,20,20,0.08)]"
    >
      <div className="project-curtain relative aspect-[4/3] overflow-hidden bg-ink">
        <Image
          src={project.image}
          alt={project.name}
          fill
          quality={95}
          sizes="(max-width: 640px) 85vw, 370px"
          className="project-img-parallax dslr-grade origin-bottom scale-[1.16] object-cover will-change-transform"
        />
        <div
          aria-hidden="true"
          className="dslr-lens-vignette pointer-events-none absolute inset-0"
        />
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-ink transition-colors group-hover:text-brand">
            {project.name}
          </h3>
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${
              project.status === "Ongoing" ? "text-brand" : "text-muted"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                project.status === "Ongoing" ? "bg-brand" : "bg-muted/50"
              }`}
            />
            {project.status}
          </span>
        </div>
        <div className="mt-1 text-xs text-muted">
          {project.area}, {project.district}
          {project.sqft ? ` · ${project.sqft}` : ""}
        </div>
      </div>
    </SpotlightCard>
  );
}
