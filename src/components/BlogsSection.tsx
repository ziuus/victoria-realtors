"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { BLOGS, BlogPost } from "@/data/victoria";
import { ScrollReveal, SpotlightCard } from "@/components/ui/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

export default function BlogsSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [readerPost, setReaderPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".blog-curtain",
        { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 18%)" },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 0.95,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        gridRef.current,
        { y: 44 },
        {
          y: -34,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.1,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".blog-parallax-card").forEach((card, idx) => {
        const shift = idx === 1 ? 62 : idx === 2 ? 32 : 16;
        gsap.fromTo(
          card,
          { y: shift },
          {
            y: -shift,
            force3D: true,
            ease: "none",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".blog-img-parallax").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -8 },
          {
            yPercent: 8,
            force3D: true,
            ease: "none",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
            },
          }
        );
      });
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="blogs" className="relative scroll-mt-20 overflow-x-clip bg-bg py-20 lg:py-24">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-ink/10 bg-surface px-3.5 py-1 text-xs font-medium text-ink">
              Journal &amp; Guides
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">
              Architecture &amp;{" "}
              <span className="text-brand">buyer guides.</span>
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
        <div ref={gridRef} className="mt-12 grid gap-8 md:grid-cols-3">
          {BLOGS.map((post) => (
            <SpotlightCard
              key={post.id}
              onClick={() => setReaderPost(post)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setReaderPost(post);
                }
              }}
              className="blog-parallax-card group flex flex-col rounded-2xl bg-surface shadow-[0_8px_28px_rgba(20,20,20,0.04)] will-change-transform transition-shadow duration-300 hover:shadow-[0_20px_48px_rgba(20,20,20,0.08)]"
            >
              <div className="blog-curtain relative aspect-[16/10] overflow-hidden bg-ink">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  quality={95}
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="blog-img-parallax dslr-grade scale-[1.14] object-cover will-change-transform"
                />
                <div
                  aria-hidden="true"
                  className="dslr-lens-vignette pointer-events-none absolute inset-0"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between text-xs text-muted">
                  <span className="font-semibold text-brand">
                    {post.location}
                  </span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-brand">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted sm:text-sm">
                  {post.excerpt}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
        </ScrollReveal>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {readerPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReaderPost(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-ink/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] bg-surface text-ink shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setReaderPost(null)}
                aria-label="Close article"
                className="sticky top-4 float-right mr-4 mt-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-ink text-white hover:bg-brand"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-ink">
                <Image
                  src={readerPost.image}
                  alt={readerPost.title}
                  fill
                  quality={95}
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="dslr-grade object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 font-mono-num text-xs text-muted">
                  <span className="font-bold uppercase tracking-wider text-brand">
                    {readerPost.location}
                  </span>
                  <span>·</span>
                  <span>{readerPost.date}</span>
                  <span>·</span>
                  <span>{readerPost.readTime}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold leading-snug sm:text-3xl">
                  {readerPost.title}
                </h3>

                <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                  {readerPost.content.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-ink/10 pt-5">
                  <span className="text-xs text-muted">
                    Explore {readerPost.location} communities
                  </span>
                  <a
                    href="#contact"
                    onClick={() => setReaderPost(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-dark"
                  >
                    Schedule a visit
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
