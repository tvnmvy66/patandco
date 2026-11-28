"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, WandSparkles } from "lucide-react";

import { cn } from "@/lib/utils";
import { BRAND, BrandLink, CONTAINER } from "@/components/brand";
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
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

/* -------------------------------------------------------------------------- */
/*  Content — edit this block, the markup below doesn't need to change         */
/* -------------------------------------------------------------------------- */

const CTA = { label: "Talk to", highlight: "PAT", href: "/contact" };

type NavLink = { label: string; href: string };
type NavGroup = {
  label: string;
  items: { label: string; description?: string; href: string }[];
};
type NavEntry = NavLink | NavGroup;

// Same structure as the reference site. Point the hrefs at your own pages.
// Add a `description` to any menu item to show a second line under it.
const NAV: NavEntry[] = [
  { label: "Auron", href: "/auron" },
  { label: "Scorpio", href: "/scorpio" },
  {
    label: "Solutions",
    items: [
      { label: "Zen Platform", href: "/solutions/zen-platform" },
      { label: "EPC Industry", href: "/solutions/epc-industry" },
      { label: "Product Engineering", href: "/solutions/product-engineering" },
      { label: "Farm Lending", href: "/solutions/farm-lending" },
    ],
  },
  {
    label: "Research",
    items: [
      { label: "Insights", href: "/research/insights" },
      { label: "Case Studies", href: "/research/case-studies" },
    ],
  },
  { label: "Latest", href: "/latest" },
  { label: "About", href: "/about" },
];

const isGroup = (e: NavEntry): e is NavGroup => "items" in e;

/* -------------------------------------------------------------------------- */
/*  Shared styles (same type size and focus ring as the footer)                */
/* -------------------------------------------------------------------------- */

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0983e]";
const NAV_ITEM = cn(
  "rounded-md px-1 py-2 text-[15px] tracking-[-0.005em] text-[#1d1a16]/85 transition-colors",
  "hover:text-black data-[state=open]:text-black",
  FOCUS,
);
// One row style for every top-level item in the mobile menu, so they all share the same left edge.
const MOBILE_ROW = "flex w-full items-center justify-between py-3.5 text-left text-lg";

/* -------------------------------------------------------------------------- */
/*  Mobile: expandable group (Solutions / Research)                            */
/* -------------------------------------------------------------------------- */

function MobileGroup({ group }: { group: NavGroup }) {
  const [expanded, setExpanded] = React.useState(false);
  const panelId = React.useId();

  return (
    <li>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((v) => !v)}
        className={cn(MOBILE_ROW, "rounded-md", FOCUS)}
      >
        {group.label}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-5 transition-transform duration-200", expanded && "rotate-180")}
        />
      </button>

      <div
        id={panelId}
        className={cn(
          "grid transition-[grid-template-rows] duration-200",
          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <ul className="overflow-hidden">
          {group.items.map((item) => (
            <li key={item.href}>
              <SheetClose asChild>
                <Link
                  href={item.href}
                  tabIndex={expanded ? 0 : -1}
                  className={cn(
                    "block rounded-md py-2.5 text-base text-[#1d1a16]/70 transition-colors hover:text-[#1d1a16]",
                    FOCUS,
                  )}
                >
                  {item.label}
                  {item.description && (
                    <span className="block text-sm text-[#1d1a16]/50">{item.description}</span>
                  )}
                </Link>
              </SheetClose>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/* -------------------------------------------------------------------------- */
/*  Header                                                                     */
/* -------------------------------------------------------------------------- */

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 font-sans text-[#1d1a16]">
      {/* Transparent, blurred backdrop that fades out toward its bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/20 backdrop-blur-lg [mask-image:linear-gradient(to_bottom,#000_60%,transparent)]"
      />

      <div
        className={cn(
          CONTAINER,
          "relative grid h-[72px] grid-cols-[1fr_auto] items-center lg:h-[88px] lg:grid-cols-[1fr_auto_1fr] 2xl:h-[112px]",
        )}
      >
        <BrandLink />

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-9 2xl:gap-11">
          {NAV.map((entry) =>
            isGroup(entry) ? (
              <DropdownMenu key={entry.label}>
                <DropdownMenuTrigger className={cn("group flex items-center gap-1.5", NAV_ITEM)}>
                  {entry.label}
                  <ChevronDown
                    className="size-4 transition-transform duration-200 group-data-[state=open]:rotate-180"
                    aria-hidden="true"
                  />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  sideOffset={12}
                  className="w-64 rounded-2xl border-[#1d1a16]/10 bg-white/90 p-2 text-[#1d1a16] shadow-lg backdrop-blur-md"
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
                        {item.description && (
                          <span className="text-sm font-normal text-[#1d1a16]/60">
                            {item.description}
                          </span>
                        )}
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
                className={NAV_ITEM}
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
            className="h-11 rounded-full bg-[#1d1a16] px-5 text-[15px] font-semibold text-white hover:bg-[#2c2721] focus-visible:ring-[#f0983e] xl:h-[50px]"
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
                className="-mr-2 size-11 rounded-full text-[#1d1a16] hover:bg-[#1d1a16]/10"
              >
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[86%] max-w-sm gap-0 border-0 bg-white p-0 text-[#1d1a16] shadow-2xl"
            >
              <SheetHeader className="px-6 pb-2 pt-6">
                <SheetTitle className="flex items-center gap-2.5 text-left text-xl font-medium">
                  {BRAND}
                </SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
              </SheetHeader>

              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 pt-2">
                <ul className="flex flex-col">
                  {NAV.map((entry) =>
                    isGroup(entry) ? (
                      <MobileGroup key={entry.label} group={entry} />
                    ) : (
                      <li key={entry.href}>
                        <SheetClose asChild>
                          <Link
                            href={entry.href}
                            aria-current={pathname === entry.href ? "page" : undefined}
                            className={cn(MOBILE_ROW, "rounded-md", FOCUS)}
                          >
                            {entry.label}
                          </Link>
                        </SheetClose>
                      </li>
                    ),
                  )}
                </ul>
              </nav>

              <div className="px-6 pb-8 pt-6">
                <SheetClose asChild>
                  <Button
                    asChild
                    className="h-12 w-full rounded-full bg-[#1d1a16] text-base font-semibold text-white hover:bg-[#2c2721]"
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
