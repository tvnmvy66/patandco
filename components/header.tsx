"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, WandSparkles } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/* -------------------------------------------------------------------------- */
/*  Content — edit this block, the markup below doesn't need to change         */
/* -------------------------------------------------------------------------- */

const BRAND = "PAT & Co.";
const CTA = { label: "Talk to", highlight: "PAT", href: "/contact" };

type NavLink = { label: string; href: string };
type NavGroup = {
  label: string;
  items: { label: string; description: string; href: string }[];
};
type NavEntry = NavLink | NavGroup;

// Placeholder navigation — replace with your own pages.
const NAV: NavEntry[] = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  {
    label: "Solutions",
    items: [
      { label: "Web apps", description: "Fast, accessible websites and apps", href: "/solutions/web" },
      { label: "Mobile", description: "Cross-platform mobile products", href: "/solutions/mobile" },
      { label: "Consulting", description: "Architecture and technical advice", href: "/solutions/consulting" },
    ],
  },
  {
    label: "Research",
    items: [
      { label: "Articles", description: "Notes on what we are learning", href: "/research/articles" },
      { label: "Experiments", description: "Prototypes and side projects", href: "/research/experiments" },
    ],
  },
  { label: "Latest", href: "/latest" },
  { label: "About", href: "/about" },
];

const isGroup = (e: NavEntry): e is NavGroup => "items" in e;

/* -------------------------------------------------------------------------- */
/*  Logo — placeholder mark: three dots for the three people behind PAT        */
/*  Replace with your real logo (SVG or <Image>) when you have one.            */
/* -------------------------------------------------------------------------- */

function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className} fill="currentColor">
      <circle cx="20" cy="9" r="7" />
      <circle cx="9" cy="29" r="7" />
      <circle cx="31" cy="29" r="7" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Header                                                                     */
/* -------------------------------------------------------------------------- */

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  const navText =
    "text-[#1d1a16]/85 hover:text-black data-[state=open]:text-black";
  const focusRing = "focus-visible:ring-[#1d1a16]/40";

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-[#1d1a16]">
      {/* Transparent, blurred backdrop that fades out toward its bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/20 backdrop-blur-lg [mask-image:linear-gradient(to_bottom,#000_60%,transparent)]"
      />

      {/* Content row: 1445px wide at a 1901px viewport, like the reference */}
      <div className="relative mx-auto grid h-20 w-full max-w-300 grid-cols-[1fr_auto] items-center px-6 lg:h-[150px] lg:grid-cols-[1fr_auto_1fr]">
        {/* Brand */}
        <Link
          href="/"
          aria-label={`${BRAND} home`}
          className={cn(
            "flex w-fit items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2",
            focusRing,
          )}
        >
          <LogoMark className="size-8" />
          <span className="text-[26px] font-medium leading-none tracking-[-0.02em]">
            {BRAND}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden items-center gap-11 lg:flex">
          {NAV.map((entry) =>
            isGroup(entry) ? (
              <DropdownMenu key={entry.label}>
                <DropdownMenuTrigger
                  className={cn(
                    "group flex items-center gap-1.5 rounded-md px-1 py-2 text-[15px] tracking-[-0.005em] outline-none transition-colors focus-visible:ring-2",
                    navText,
                    focusRing,
                  )}
                >
                  {entry.label}
                  <ChevronDown
                    className="size-4 transition-transform duration-200 group-data-[state=open]:rotate-180"
                    aria-hidden="true"
                  />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  sideOffset={14}
                  className="w-72 rounded-2xl border-[#1d1a16]/10 bg-white/90 p-2 text-[#1d1a16] shadow-lg backdrop-blur-md"
                >
                  {entry.items.map((item) => (
                    <DropdownMenuItem
                      key={item.href}
                      asChild
                      className="cursor-pointer rounded-xl p-3 focus:bg-[#1d1a16]/5"
                    >
                      <Link href={item.href} className="flex flex-col items-start gap-0.5">
                        <span className="text-[15px] font-medium text-[#1d1a16]">
                          {item.label}
                        </span>
                        <span className="text-sm font-normal text-[#1d1a16]/60">
                          {item.description}
                        </span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={entry.href}
                href={entry.href}
                aria-current={pathname === entry.href ? "page" : undefined}
                className={cn(
                  "rounded-md px-1 py-2 text-[15px] tracking-[-0.005em] transition-colors focus-visible:outline-none focus-visible:ring-2",
                  navText,
                  focusRing,
                )}
              >
                {entry.label}
              </Link>
            ),
          )}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden justify-self-end lg:block">
          <Button
            asChild
            className="h-[50px] rounded-full bg-[#1d1a16] px-5 text-[15px] font-semibold text-white hover:bg-[#2c2721] focus-visible:ring-[#f0983e]"
          >
            <Link href={CTA.href}>
              <WandSparkles className="size-[18px]" aria-hidden="true" />
              <span>
                {CTA.label} <span className="text-[#f0983e]">{CTA.highlight}</span>
              </span>
            </Link>
          </Button>
        </div>

        {/* Mobile menu */}
        <div className="justify-self-end lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
                className="size-11 rounded-full text-[#1d1a16] hover:bg-[#1d1a16]/10"
              >
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[88%] max-w-sm border-l-[#1d1a16]/10 bg-white p-0 text-[#1d1a16]"
            >
              <SheetHeader className="px-6 pt-6">
                <SheetTitle className="flex items-center gap-2.5 text-left text-xl font-medium">
                  <LogoMark className="size-6" />
                  {BRAND}
                </SheetTitle>
              </SheetHeader>

              <div className="flex h-full flex-col px-6 pb-8 pt-4">
                <Accordion type="multiple" className="w-full">
                  {NAV.map((entry) =>
                    isGroup(entry) ? (
                      <AccordionItem
                        key={entry.label}
                        value={entry.label}
                        className="border-[#1d1a16]/10"
                      >
                        <AccordionTrigger className="py-4 text-lg font-normal hover:no-underline">
                          {entry.label}
                        </AccordionTrigger>
                        <AccordionContent className="pb-2">
                          <ul className="flex flex-col">
                            {entry.items.map((item) => (
                              <li key={item.href}>
                                <SheetClose asChild>
                                  <Link href={item.href} className="block rounded-lg py-2.5">
                                    <span className="block text-base">{item.label}</span>
                                    <span className="block text-sm text-[#1d1a16]/60">
                                      {item.description}
                                    </span>
                                  </Link>
                                </SheetClose>
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    ) : (
                      <div key={entry.href} className="border-b border-[#1d1a16]/10">
                        <SheetClose asChild>
                          <Link
                            href={entry.href}
                            className="block py-4 text-lg"
                            aria-current={pathname === entry.href ? "page" : undefined}
                          >
                            {entry.label}
                          </Link>
                        </SheetClose>
                      </div>
                    ),
                  )}
                </Accordion>

                <SheetClose asChild>
                  <Button
                    asChild
                    className="mt-8 h-12 w-full rounded-full bg-[#1d1a16] text-base font-semibold text-white hover:bg-[#2c2721]"
                  >
                    <Link href={CTA.href}>
                      <WandSparkles className="size-[18px]" aria-hidden="true" />
                      <span>
                        {CTA.label} <span className="text-[#f0983e]">{CTA.highlight}</span>
                      </span>
                    </Link>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}