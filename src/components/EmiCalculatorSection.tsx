"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NumberFlow from "@number-flow/react";
import { motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { BANK_PRESETS, NRI_FAQS } from "@/data/victoria";
import { ScrollReveal } from "@/components/ui/MotionPrimitives";

function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

gsap.registerPlugin(ScrollTrigger);

export default function EmiCalculatorSection() {
  const cockpitRef = useRef<HTMLDivElement>(null);
  const [propertyPrice, setPropertyPrice] = useState(8500000);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(8.4);
  const [tenureYears, setTenureYears] = useState(20);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cockpitRef.current) {
        gsap.fromTo(
          cockpitRef.current,
          { scale: 0.9, rotateX: 8, y: 76 },
          {
            scale: 1.02,
            rotateX: 0,
            y: -44,
            transformPerspective: 1100,
            force3D: true,
            ease: "none",
            scrollTrigger: {
              trigger: cockpitRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      }
      gsap.fromTo(
        ".emi-controls-parallax",
        { y: 42 },
        {
          y: -32,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: cockpitRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  const calc = useMemo(() => {
    const dp = (propertyPrice * downPaymentPct) / 100;
    const principal = Math.max(0, propertyPrice - dp);
    const r = interestRate / 12 / 100;
    const n = tenureYears * 12;
    const factor = r > 0 ? Math.pow(1 + r, n) : 1;
    const emi = r > 0 ? (principal * r * factor) / (factor - 1) : principal / n;
    const totalPayable = emi * n;
    const totalInterest = Math.max(0, totalPayable - principal);
    const principalShare = totalPayable > 0 ? (principal / totalPayable) * 100 : 100;

    return {
      dp,
      principal: Math.round(principal),
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayable: Math.round(totalPayable),
      principalShare,
    };
  }, [propertyPrice, downPaymentPct, interestRate, tenureYears]);

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const principalDash = (calc.principalShare / 100) * circumference;

  return (
    <section id="emi" className="relative scroll-mt-20 overflow-x-clip bg-bg py-20 lg:py-24">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-14">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-ink/10 bg-surface px-3.5 py-1 text-xs font-medium text-ink">
              Home Loans &amp; EMI
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">
              Plan your villa{" "}
              <span className="text-brand">finances clearly.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
            <span className="font-mono-num uppercase tracking-wider">
              Bank Rates:
            </span>
            {BANK_PRESETS.map((bank) => (
              <button
                key={bank.name}
                type="button"
                onClick={() => setInterestRate(bank.rate)}
                className={`font-semibold transition ${
                  Math.abs(interestRate - bank.rate) < 0.01
                    ? "text-brand underline underline-offset-4"
                    : "text-ink/65 hover:text-ink"
                }`}
              >
                {bank.name.split(" ")[0]} ({bank.rate}%)
              </button>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Clean Sliders */}
          <div className="emi-controls-parallax space-y-8 will-change-transform lg:col-span-6">
            <div>
              <div className="mb-3 flex items-baseline justify-between">
                <label htmlFor="price-range" className="text-sm font-semibold text-ink">
                  Villa Value
                </label>
                <span className="font-mono-num text-lg font-bold text-ink">
                  {formatINR(propertyPrice)}
                </span>
              </div>
              <input
                id="price-range"
                type="range"
                min={4500000}
                max={30000000}
                step={100000}
                value={propertyPrice}
                onChange={(e) => setPropertyPrice(Number(e.target.value))}
                className="vr-slider w-full bg-ink/12"
              />
              <div className="mt-1.5 flex justify-between font-mono-num text-[11px] text-muted">
                <span>₹45 Lakhs</span>
                <span>₹3.0 Cr</span>
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-baseline justify-between">
                <label htmlFor="dp-range" className="text-sm font-semibold text-ink">
                  Down Payment ({downPaymentPct}%)
                </label>
                <span className="font-mono-num text-lg font-bold text-ink">
                  {formatINR(calc.dp)}
                </span>
              </div>
              <input
                id="dp-range"
                type="range"
                min={10}
                max={50}
                step={5}
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                className="vr-slider w-full bg-ink/12"
              />
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <div className="mb-3 flex items-baseline justify-between">
                  <label htmlFor="rate-range" className="text-sm font-semibold text-ink">
                    Interest Rate
                  </label>
                  <span className="font-mono-num text-lg font-bold text-brand">
                    {interestRate.toFixed(2)}%
                  </span>
                </div>
                <input
                  id="rate-range"
                  type="range"
                  min={7.0}
                  max={12.0}
                  step={0.05}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="vr-slider w-full bg-ink/12"
                />
              </div>

              <div>
                <div className="mb-3 flex items-baseline justify-between">
                  <label htmlFor="tenure-range" className="text-sm font-semibold text-ink">
                    Tenure
                  </label>
                  <span className="font-mono-num text-lg font-bold text-ink">
                    {tenureYears} yrs
                  </span>
                </div>
                <input
                  id="tenure-range"
                  type="range"
                  min={5}
                  max={30}
                  step={1}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="vr-slider w-full bg-ink/12"
                />
              </div>
            </div>

            <div className="border-t border-ink/10 pt-6">
              <div className="mb-3 font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                NRI Home Loan Questions
              </div>
              <div className="divide-y divide-ink/10">
                {NRI_FAQS.map((faq, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div key={faq.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 py-3.5 text-left text-sm font-semibold text-ink"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-brand transition-transform ${
                            open ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {open && (
                        <p className="pb-4 text-xs leading-relaxed text-muted">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: GSAP Scroll-Expanded Summary Stage with Animated Ring + NumberFlow */}
          <div
            ref={cockpitRef}
            className="rounded-[2rem] bg-ink p-8 text-white will-change-transform sm:p-10 lg:col-span-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <div className="font-mono-num text-xs uppercase tracking-[0.2em] text-white/55">
                  Estimated Monthly EMI
                </div>
                <div className="font-mono-num mt-2 flex items-baseline text-4xl font-bold tracking-tight sm:text-5xl">
                  <NumberFlow
                    value={calc.emi}
                    locales="en-IN"
                    format={{
                      style: "currency",
                      currency: "INR",
                      maximumFractionDigits: 0,
                    }}
                  />
                  <span className="ml-1 text-base font-normal text-white/50">
                    /mo
                  </span>
                </div>
              </div>

              {/* Clean Animated SVG Donut Ring */}
              <div className="relative grid h-36 w-36 place-items-center">
                <svg className="h-36 w-36 -rotate-90" viewBox="0 0 140 140">
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="12"
                  />
                  <motion.circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#e4122b"
                    strokeWidth="12"
                    strokeLinecap="round"
                    animate={{
                      strokeDasharray: `${principalDash} ${circumference}`,
                    }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  />
                </svg>
                <div className="absolute text-center">
                  <div className="text-[10px] uppercase tracking-wider text-white/55">
                    Principal
                  </div>
                  <div className="font-mono-num text-base font-bold">
                    {Math.round(calc.principalShare)}%
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/12 pt-7">
              <div>
                <div className="text-xs text-white/55">Loan Amount</div>
                <div className="font-mono-num mt-1 text-base font-bold sm:text-lg">
                  <NumberFlow
                    value={calc.principal}
                    locales="en-IN"
                    format={{
                      style: "currency",
                      currency: "INR",
                      maximumFractionDigits: 0,
                    }}
                  />
                </div>
              </div>
              <div>
                <div className="text-xs text-white/55">Total Interest</div>
                <div className="font-mono-num mt-1 text-base font-bold text-brand sm:text-lg">
                  <NumberFlow
                    value={calc.totalInterest}
                    locales="en-IN"
                    format={{
                      style: "currency",
                      currency: "INR",
                      maximumFractionDigits: 0,
                    }}
                  />
                </div>
              </div>
              <div>
                <div className="text-xs text-white/55">Total Payable</div>
                <div className="font-mono-num mt-1 text-base font-bold sm:text-lg">
                  <NumberFlow
                    value={calc.totalPayable}
                    locales="en-IN"
                    format={{
                      style: "currency",
                      currency: "INR",
                      maximumFractionDigits: 0,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-9 border-t border-white/12 pt-6">
              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                Check Loan Eligibility with Our Desk
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
