
import Link from "next/link";
import { cn } from "@/lib/utils";

export const BRAND = "PAT & Co.";

export const CONTAINER =
  "mx-auto w-full max-w-[1605px] px-5 sm:px-8 lg:px-12 xl:px-20";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <circle cx="20" cy="9" r="7" />
      <circle cx="9" cy="29" r="7" />
      <circle cx="31" cy="29" r="7" />
    </svg>
  );
}

export function BrandLink({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${BRAND} home`}
      className={cn(
        "flex w-fit items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0983e]",
        className,
      )}
    >
      <LogoMark className="size-8" />
      <span className="text-[26px] font-medium leading-none tracking-[-0.02em]">
        {BRAND}
      </span>
    </Link>
  );
}
