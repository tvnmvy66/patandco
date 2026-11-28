"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Check,
  Code2,
  Compass,
  FileCheck2,
  Layers,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import { CONTAINER } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* -------------------------------------------------------------------------- */
/*  Rich Offer Data                                                           */
/* -------------------------------------------------------------------------- */

const BUILD_DELIVERABLES = [
  {
    icon: Compass,
    title: "Bespoke UI/UX & Brand Direction",
    detail:
      "Tailored layout, typography, and interactive motion built around your audience—never a recycled template.",
  },
  {
    icon: Code2,
    title: "Clean, High-Speed Engineering",
    detail:
      "Modern Next.js & interactive 3D architecture engineered for instant page loads and seamless responsiveness.",
  },
  {
    icon: FileCheck2,
    title: "Search-Ready & Privacy-First",
    detail:
      "Technical SEO, structured metadata, accessible contrast, and modern privacy standards built in from day one.",
  },
  {
    icon: ShieldCheck,
    title: "Full Ownership & Clean Handover",
    detail:
      "Your domain, repository, content, and hosting live in your name. Zero proprietary lock-in or surprise buyouts.",
  },
];

const BUILD_MILESTONES = [
  "01 Positioning",
  "02 Design Craft",
  "03 Engineering",
  "04 Launch & Handover",
];

type ReportTab = "performance" | "updates" | "insights";

const REPORT_TABS: {
  id: ReportTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  headline: string;
  metrics: { label: string; value: string; delta: string }[];
  notes: string[];
}[] = [
  {
    id: "performance",
    label: "Performance",
    icon: Activity,
    headline: "Site health & speed benchmarks",
    metrics: [
      { label: "Core Web Vitals", value: "99 / 100", delta: "Optimal" },
      { label: "Monthly Uptime", value: "99.99%", delta: "Zero incidents" },
      { label: "Median Page Load", value: "0.72s", delta: "-18% vs launch" },
    ],
    notes: [
      "Security & framework patches applied automatically",
      "Broken link, SSL & form delivery checks verified weekly",
    ],
  },
  {
    id: "updates",
    label: "Updates",
    icon: RefreshCw,
    headline: "Shipped this month without lifting a finger",
    metrics: [
      { label: "Page & Copy Edits", value: "6 shipped", delta: "< 24h turnaround" },
      { label: "New Case Study", value: "Published", delta: "With OG & schema" },
      { label: "Asset Optimisation", value: "14 media", delta: "WebP / AVIF" },
    ],
    notes: [
      "Refined service landing copy for Q4 campaign",
      "Added interactive pricing comparison block per brief",
    ],
  },
  {
    id: "insights",
    label: "Insights",
    icon: BarChart3,
    headline: "Plain-English progress reports",
    metrics: [
      { label: "Qualified Enquiries", value: "+34%", delta: "MoM conversion" },
      { label: "Organic Impressions", value: "18.4k", delta: "+22% organic search" },
      { label: "Top Entry Page", value: "/services", delta: "4m 12s avg read" },
    ],
    notes: [
      "Visitors drop off less when case studies appear above pricing",
      "Next month priority: expand structured schema for core service pages",
    ],
  },
];

const PARTNERSHIP_PILLARS = [
  "Proactive maintenance, security & uptime monitoring",
  "On-demand content, visual & layout updates",
  "Monthly plain-English progress reports",
  "Clear performance & conversion insights",
];

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

export default function OfferSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<ReportTab>("performance");

  const activeReport =
    REPORT_TABS.find((t) => t.id === activeTab) ?? REPORT_TABS[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-offer-card]", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="offer"
      ref={sectionRef}
      aria-labelledby="offer-heading"
      className="relative scroll-mt-24 border-t border-[#1d1a16]/10 bg-[#faf8f5] py-20 font-sans text-[#1d1a16] sm:py-28 lg:py-32"
    >
      <div className={CONTAINER}>
        {/* Editorial Intro Band */}
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#1d1a16]/60">
              <span className="inline-block size-2 rounded-full bg-[#f0983e]" />
              What We Offer
            </p>
            <h2
              id="offer-heading"
              className="mt-4 max-w-2xl text-[34px] font-medium leading-[1.06] tracking-[-0.03em] sm:text-[46px] lg:text-[54px]"
            >
              Two clear engagements.{" "}
              <span className="font-light text-[#1d1a16]/70">
                Built to launch strong and stay sharp.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-[#1d1a16]/70 lg:justify-self-end lg:text-lg">
            No bloated retainers disguised as web design, and no vanishing act
            after go-live. Start with a bespoke build you own outright, then
            partner with us to keep every page performing at its peak.
          </p>
        </div>

        {/* Two Core Offer Cards */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {/* 1. THE BUILD — one-time */}
          <article
            data-offer-card
            className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#1d1a16]/12 bg-white p-7 shadow-xs transition-shadow duration-300 hover:shadow-xl sm:p-10"
          >
            <div>
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#1d1a16]/10 bg-[#faf8f5] px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#1d1a16]">
                  <Layers className="size-3.5 text-[#f0983e]" />
                  <span>01 · One-time</span>
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#1d1a16]/50">
                  Full Ownership
                </span>
              </div>

              <h3 className="mt-7 text-[32px] font-medium leading-tight tracking-[-0.03em] sm:text-[38px]">
                The Build
              </h3>

              <blockquote className="mt-4 border-l-2 border-[#f0983e] pl-4 text-lg font-medium leading-snug text-[#1d1a16] sm:text-xl">
                “A bespoke website, designed and delivered. Yours to own, built
                to last.”
              </blockquote>

              <p className="mt-4 text-[15px] leading-relaxed text-[#1d1a16]/70">
                Crafted from a blank canvas for ambitious businesses,
                consultancies, and founders ready to turn visitors into
                confident enquiries.
              </p>

              {/* Deliverables Grid */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {BUILD_DELIVERABLES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#1d1a16]/8 bg-[#faf8f5]/75 p-4 transition-colors group-hover:bg-[#faf8f5]"
                    >
                      <Icon
                        className="size-5 text-[#f0983e]"
                        aria-hidden="true"
                      />
                      <h4 className="mt-3 text-[15px] font-semibold text-[#1d1a16]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#1d1a16]/65">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Build Cadence Strip */}
              <div className="mt-7 rounded-2xl border border-dashed border-[#1d1a16]/15 bg-[#faf8f5]/50 p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1d1a16]/55">
                  Delivery Roadmap
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {BUILD_MILESTONES.map((step, i) => (
                    <React.Fragment key={step}>
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#1d1a16] shadow-2xs ring-1 ring-[#1d1a16]/10">
                        {step}
                      </span>
                      {i < BUILD_MILESTONES.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="text-xs text-[#1d1a16]/35"
                        >
                          →
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#1d1a16]/10 pt-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#1d1a16]/50">
                  Engagement
                </p>
                <p className="text-sm font-semibold text-[#1d1a16]">
                  Fixed scope · Tailored quote
                </p>
              </div>
              <Button
                asChild
                className="h-11 rounded-full bg-[#1d1a16] px-6 text-sm font-semibold text-white hover:bg-[#2c2721]"
              >
                <Link href="/contact">
                  Scope The Build
                  <ArrowUpRight className="ml-1.5 size-4 text-[#f0983e]" />
                </Link>
              </Button>
            </div>
          </article>

          {/* 2. THE PARTNERSHIP — monthly */}
          <article
            data-offer-card
            className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#1d1a16] p-7 text-white shadow-xl sm:p-10"
          >
            {/* Subtle Ambient Amber Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[#f0983e]/18 blur-[90px]"
            />

            <div className="relative z-10">
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-white">
                  <RefreshCw className="size-3.5 text-[#f0983e]" />
                  <span>02 · Monthly</span>
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#f0983e]">
                  Post-Launch Stewardship
                </span>
              </div>

              <h3 className="mt-7 text-[32px] font-medium leading-tight tracking-[-0.03em] sm:text-[38px]">
                The Partnership
              </h3>

              <blockquote className="mt-4 border-l-2 border-[#f0983e] pl-4 text-lg font-medium leading-snug text-white sm:text-xl">
                “We look after everything after launch: maintenance, updates,
                monthly progress reports and clear insights on site’s
                performance.”
              </blockquote>

              <p className="mt-4 text-[15px] leading-relaxed text-white/75">
                You run your business; we keep your presence sharp. Think of us
                as your embedded web team—monitoring, refining, and reporting
                every single month.
              </p>

              {/* Interactive Monthly Report Preview */}
              <div className="mt-7 rounded-2xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-sm sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
                      Interactive Preview
                    </p>
                    <p className="text-sm font-medium text-white">
                      Sample Monthly Partner Report
                    </p>
                  </div>

                  {/* Framer Motion Tab Switcher */}
                  <div
                    role="tablist"
                    aria-label="Monthly report preview tabs"
                    className="inline-flex rounded-full bg-black/35 p-1"
                  >
                    {REPORT_TABS.map((tab) => {
                      const active = tab.id === activeTab;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveTab(tab.id)}
                          className={cn(
                            "relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0983e]",
                            active
                              ? "text-[#1d1a16]"
                              : "text-white/70 hover:text-white"
                          )}
                        >
                          {active && (
                            <motion.span
                              layoutId="partnership-tab-pill"
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-full bg-[#f0983e]"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Report Content */}
                <motion.div
                  key={activeReport.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-4"
                >
                  <p className="text-xs font-medium text-white/70">
                    {activeReport.headline}
                  </p>

                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    {activeReport.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/10 bg-black/25 p-3"
                      >
                        <p className="text-[11px] text-white/55">{m.label}</p>
                        <p className="mt-1 font-mono text-base font-semibold text-white sm:text-lg">
                          {m.value}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-[#f0983e]">
                          {m.delta}
                        </p>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-3.5 space-y-1.5">
                    {activeReport.notes.map((note) => (
                      <li
                        key={note}
                        className="flex items-start gap-2 text-xs text-white/75"
                      >
                        <span className="mt-1.5 inline-block size-1 shrink-0 rounded-full bg-[#f0983e]" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Checklist */}
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {PARTNERSHIP_PILLARS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-white/85"
                  >
                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#f0983e]/20 text-[#f0983e]">
                      <Check className="size-3" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer CTA */}
            <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-white/50">
                  Cadence
                </p>
                <p className="text-sm font-semibold text-white">
                  Monthly rolling · Cancel anytime
                </p>
              </div>
              <Button
                asChild
                className="h-11 rounded-full bg-[#f0983e] px-6 text-sm font-semibold text-[#1d1a16] hover:bg-[#f5a959]"
              >
                <Link href="/contact">
                  Start The Partnership
                  <ArrowUpRight className="ml-1.5 size-4" />
                </Link>
              </Button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
