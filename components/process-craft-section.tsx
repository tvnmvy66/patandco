"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { CONTAINER } from "@/components/brand";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* -------------------------------------------------------------------------- */
/*  Process Data                                                              */
/* -------------------------------------------------------------------------- */

const PROCESS_STEPS = [
  {
    step: "01",
    phase: "Discovery & Positioning",
    duration: "Week 1",
    summary:
      "We clarify who you’re talking to in your market, audit your current digital footprint, and map a focused site structure where every page has a job.",
  },
  {
    step: "02",
    phase: "Bespoke Design & Motion",
    duration: "Weeks 2–3",
    summary:
      "We design your visual language from scratch—typography, layout rhythm, and interactive 3D moments—reviewing directly with you with zero handoffs.",
  },
  {
    step: "03",
    phase: "Engineering & Search Readiness",
    duration: "Weeks 4–5",
    summary:
      "Built in modern React & Next.js with responsive precision, technical SEO, accessible markup, and Core Web Vitals tuned before a single URL goes live.",
  },
  {
    step: "04",
    phase: "Launch & Ongoing Partnership",
    duration: "Day 1 & Beyond",
    summary:
      "You take full ownership of your bespoke build. From there, we stay—handling updates, maintenance, performance insights, and monthly progress reports.",
  },
];

export default function ProcessCraftSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-process-step]", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-process-grid]",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="relative scroll-mt-24 border-t border-[#1d1a16]/10 bg-[#faf8f5] py-20 font-sans text-[#1d1a16] sm:py-28 lg:py-32"
    >
      <div className={CONTAINER}>
        {/* Part 1: One Team, Start to Finish */}
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#1d1a16]/60">
            <span className="inline-block size-2 rounded-full bg-[#f0983e]" />
            How We Work
          </p>
          <h2
            id="process-heading"
            className="mt-4 text-[34px] font-medium leading-[1.06] tracking-[-0.03em] sm:text-[46px] lg:text-[52px]"
          >
            From blank canvas to{" "}
            <span className="font-light text-[#1d1a16]/70">
              long-term digital asset.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#1d1a16]/70 sm:text-lg">
            One team from your first discovery call through launch and monthly
            evolution. No lost context, no agency relays.
          </p>
        </div>

        {/* 4-Step Timeline Grid */}
        <div
          data-process-grid
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              data-process-step
              className="flex flex-col justify-between rounded-[24px] border border-[#1d1a16]/12 bg-white p-6 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#f0983e]">
                    STEP {item.step}
                  </span>
                  <span className="rounded-full bg-[#faf8f5] px-2.5 py-1 font-mono text-[11px] text-[#1d1a16]/65 ring-1 ring-[#1d1a16]/10">
                    {item.duration}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-medium tracking-[-0.02em] text-[#1d1a16]">
                  {item.phase}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1d1a16]/70">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}