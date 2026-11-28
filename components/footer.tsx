import Link from "next/link";

import { BRAND, BrandLink, CONTAINER } from "@/components/brand";

/* -------------------------------------------------------------------------- */
/*  Content — edit this block, the markup below doesn't need to change         */
/* -------------------------------------------------------------------------- */

// Placeholder tagline — replace with your own line (one string per line).
const TAGLINE = ["Three minds,", "one studio."];

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
  { label: "X (formerly Twitter)", href: "https://x.com/", icon: "x" },
] as const;

// Same two link columns as the reference site. Point the hrefs at your own pages.
const LINK_COLUMNS: { label: string; href: string }[][] = [
  [
    { label: "Home Page", href: "/" },
    { label: "Scorpio", href: "/scorpio" },
    { label: "Auron", href: "/auron" },
    { label: "Zen Platform", href: "/solutions/zen-platform" },
    { label: "EPC Industry", href: "/solutions/epc-industry" },
    { label: "Product Engineering", href: "/solutions/product-engineering" },
    { label: "Farm Lending", href: "/solutions/farm-lending" },
  ],
  [
    { label: "Blogs", href: "/research/insights" },
    { label: "Case Studies", href: "/research/case-studies" },
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Contact Us", href: "/contact" },
  ],
];

/* -------------------------------------------------------------------------- */
/*  Shared styles (same type size and focus ring as the header)                */
/* -------------------------------------------------------------------------- */

const LINK =
  "rounded-sm text-[15px] leading-6 text-white/85 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0983e]";
const HEADING = "text-[15px] font-semibold leading-6";
const LIST = "flex flex-col gap-3.5";

/* -------------------------------------------------------------------------- */
/*  Icons                                                                      */
/* -------------------------------------------------------------------------- */

function SocialIcon({ name }: { name: "linkedin" | "x" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0">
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
/*  Footer                                                                     */
/* -------------------------------------------------------------------------- */

export default function Footer() {
  return (
    <footer className="bg-[#1d1a16] font-sans text-white">
      <div className={CONTAINER}>
        <div className="grid gap-12 py-12 lg:grid-cols-[1fr_auto] lg:gap-24 lg:pb-16 lg:pt-24">
          {/* Left: brand on top, tagline at the bottom */}
          <div className="flex flex-col justify-between gap-10">
            <BrandLink />

            <p className="text-[34px] font-light leading-[0.95] tracking-[-0.02em] sm:text-[44px]">
              {TAGLINE.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>

          {/* Right: laptop = Follow Us + two link columns in one row.
              Mobile/tablet = Follow Us on top, link columns side by side below. */}
          <div className="grid grid-cols-2 gap-x-12 gap-y-10 sm:gap-x-20 lg:flex lg:items-start lg:gap-x-12">
            <div className="col-span-2 lg:col-span-1">
              <h2 className={`${HEADING} mb-3.5`}>Follow Us</h2>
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

            {LINK_COLUMNS.map((col, i) => (
              <ul key={i} className={LIST}>
                {col.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={LINK}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Bottom-most bar */}
        <div className="border-t border-white/10 py-6">
          <p className="text-sm text-white/70">
            Copyright © {new Date().getFullYear()} {BRAND} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}