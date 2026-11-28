
import Link from "next/link";

import { BRAND, BrandLink, CONTAINER } from "@/components/brand";

/* -------------------------------------------------------------------------- */
/*  Footer Content                                                            */
/* -------------------------------------------------------------------------- */

const TAGLINE = ["Three minds,", "one studio."];

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
  { label: "X (formerly Twitter)", href: "https://x.com/", icon: "x" },
] as const;

const LINK_COLUMNS: { label: string; href: string }[][] = [
  [
    { label: "Home", href: "/" },
    { label: "Portfolio Websites", href: "/services/portfolio-websites" },
    { label: "Business Websites", href: "/services/business-websites" },
    { label: "E-commerce Websites", href: "/services/ecommerce-websites" },
    { label: "Website Management", href: "/services/website-management" },
  ],
  [
    { label: "Pricing", href: "/pricing" },
    { label: "Projects", href: "/projects" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
];

/* -------------------------------------------------------------------------- */
/*  Shared Styles                                                             */
/* -------------------------------------------------------------------------- */

const LINK =
  "rounded-sm text-[15px] leading-6 text-white/85 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0983e]";

const HEADING = "text-[15px] font-semibold leading-6";

const LIST = "flex flex-col gap-3.5";

/* -------------------------------------------------------------------------- */
/*  Social Icons                                                              */
/* -------------------------------------------------------------------------- */

function SocialIcon({ name }: { name: "linkedin" | "x" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-5 shrink-0"
    >
      <circle cx="12" cy="12" r="12" fill="#fff" />

      {name === "linkedin" ? (
        <g transform="translate(6.1 6.05) scale(.5)" fill="#1d1a16">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286z" />
          <path d="M5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zM7.119 20.452H3.555V9h3.564v11.452z" />
        </g>
      ) : (
        <g transform="translate(6.6 6.6) scale(.45)" fill="#1d1a16">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </g>
      )}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */

export default function Footer() {
  return (
    <footer className="bg-[#1d1a16] font-sans text-white">
      <div className={CONTAINER}>
        <div className="grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20 lg:pb-16 lg:pt-24">

          {/* Left Section: Brand + Tagline */}
          <div className="flex min-h-full flex-col justify-between gap-12">
            <div>
              <BrandLink />
            </div>

            <p className="max-w-[420px] text-[34px] font-light leading-[1.05] tracking-[-0.035em] sm:text-[44px] lg:text-[48px]">
              {TAGLINE.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>

          {/* Right Section: Follow Us + Navigation */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:gap-x-16 lg:flex lg:items-start lg:gap-x-12 xl:gap-x-16">

            {/* Follow Us — unchanged */}
            <div className="col-span-2 lg:col-span-1">
              <h2 className={`${HEADING} mb-3.5`}>
                Follow Us
              </h2>

              <ul className={LIST}>
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <Link
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${LINK} flex items-center gap-2`}
                    >
                      <SocialIcon name={s.icon} />
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation Column 1 */}
            <ul className={`${LIST} min-w-0`}>
              {LINK_COLUMNS[0].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={LINK}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Navigation Column 2 */}
            <ul className={`${LIST} min-w-0`}>
              {LINK_COLUMNS[1].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={LINK}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/10 py-6">
          <p className="text-sm text-white/70">
            Copyright © {2026} {BRAND} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
