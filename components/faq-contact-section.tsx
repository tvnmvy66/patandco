"use client";

import React from "react";

import { CONTAINER } from "@/components/brand";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/* -------------------------------------------------------------------------- */
/*  FAQ Data                                                                  */
/* -------------------------------------------------------------------------- */

const FAQS = [
  {
    q: "Do I really own the website outright after The Build?",
    a: "Yes—100%. Your codebase, design assets, domain, and hosting accounts belong directly to your business. We never hold sites hostage on proprietary platforms or charge exit fees.",
  },
  {
    q: "Do I have to take The Partnership after my website launches?",
    a: "Not at all. The Build stands completely on its own as a one-time delivery. Most clients choose The Partnership because they’d rather focus on running their business while we handle updates, technical maintenance, and monthly performance reporting.",
  },
  {
    q: "What actually happens each month in The Partnership?",
    a: "We keep dependencies, security, and uptime tight, carry out your requested page, copy, and visual updates, and send you a clear monthly progress report showing how your site is performing—plus plain-English recommendations for what to improve next.",
  },
  {
    q: "How long does a bespoke build typically take?",
    a: "Most business and portfolio flagship sites move from kickoff to launch in 4 to 6 weeks, depending on page count, bespoke 3D scenes, and how quickly content reviews come back. Because you work directly with one team from start to finish, there are no agency bottlenecks.",
  },
  {
    q: "Why do you focus so much on tone and audience positioning?",
    a: "Tone, trust signals, and search behaviour vary massively by industry and buyer expectations. We write, design, and structure every site around your exact audience—clear language, understated authority, privacy-ready analytics, and search foundations built in from day one.",
  },
];

export default function FaqContactSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 border-t border-[#1d1a16]/10 bg-white py-20 font-sans text-[#1d1a16] sm:py-28"
    >
      <div className={CONTAINER}>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#1d1a16]/60">
              <span className="inline-block size-2 rounded-full bg-[#f0983e]" />
              Common Questions
            </p>
            <h2
              id="faq-heading"
              className="mt-4 text-[32px] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[42px]"
            >
              Straight answers,{" "}
              <span className="font-light text-[#1d1a16]/70">
                before we start.
              </span>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#1d1a16]/70">
              Everything you need to know about owning your build, how monthly
              partnerships work, and what working with a single three-person
              studio feels like.
            </p>
          </div>

          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="rounded-[24px] border-[#1d1a16]/12 bg-[#faf8f5]/60"
          >
            {FAQS.map((faq, idx) => (
              <AccordionItem
                key={faq.q}
                value={`item-${idx}`}
                className="border-[#1d1a16]/10 px-2 data-open:bg-white"
              >
                <AccordionTrigger className="py-5 text-base font-medium text-[#1d1a16] hover:no-underline sm:text-[17px]">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-[#1d1a16]/75">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
