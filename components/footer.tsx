import Link from "next/link";

/* -------------------------------------------------------------------------- */
/*  Content — edit this block, the markup below doesn't need to change         */
/* -------------------------------------------------------------------------- */

const BRAND = "PAT & Co.";

// Placeholder tagline — replace with your own line (one string per line).
const TAGLINE = ["Three minds,", "one studio."];

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
  { label: "X (formerly Twitter)", href: "https://x.com/", icon: "x" },
] as const;

// Placeholder links — replace with your own pages.
const LINK_COLUMNS: { label: string; href: string }[][] = [
  [
    { label: "Home Page", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Solutions", href: "/solutions" },
    { label: "Research", href: "/research" },
    { label: "Latest", href: "/latest" },
  ],
  [
    { label: "Blogs", href: "/blogs" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Contact Us", href: "/contact" },
  ],
];

/* -------------------------------------------------------------------------- */
/*  Icons                                                                      */
/* -------------------------------------------------------------------------- */

// Placeholder mark: three dots for the three people behind PAT.
function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className} fill="currentColor">
      <circle cx="20" cy="9" r="7" />
      <circle cx="9" cy="29" r="7" />
      <circle cx="31" cy="29" r="7" />
    </svg>
  );
}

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
  const linkClass =
    "rounded-sm text-base leading-6 text-white/90 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0983e]";

  return (
    <footer className="bg-[#1d1a16] text-white">
      <div className="mx-auto grid w-full max-w-300 gap-14 px-6 py-14 lg:grid-cols-[1fr_auto] lg:gap-24 lg:py-[96px]">
        {/* Left: brand, tagline, copyright */}
        <div className="flex flex-col justify-between gap-12">
          <Link
            href="/"
            aria-label={`${BRAND} home`}
            className="flex w-fit items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0983e]"
          >
            <LogoMark className="size-8" />
            <span className="text-[26px] font-medium leading-none tracking-[-0.02em]">
              {BRAND}
            </span>
          </Link>

          <p className="text-[34px] font-light leading-[0.95] tracking-[-0.02em] sm:text-[44px]">
            {TAGLINE.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>

          <p className="text-[15px] text-white/90">
            Copyright © {2026} {BRAND} All rights reserved.
          </p>
        </div>

        {/* Right: socials + link columns */}
        <div className="grid grid-cols-2 gap-x-12 gap-y-10 sm:flex sm:gap-x-12 lg:gap-x-[48px]">
          <div>
            <h2 className="mb-[18px] text-base font-semibold leading-6">Follow Us</h2>
            <ul className="flex flex-col gap-[18px]">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} flex items-center gap-2`}
                  >
                    <SocialIcon name={s.icon} />
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {LINK_COLUMNS.map((col, i) => (
            <ul key={i} className="flex flex-col gap-[18px] sm:pr-4">
              {col.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </footer>
  );
}