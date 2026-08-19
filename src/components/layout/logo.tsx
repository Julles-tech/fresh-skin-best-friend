import { cn } from "@/lib/utils";

/**
 * Brand mark: a honeycomb hexagon (Jasmine's beekeeping) with a leaf cut into
 * negative space (botanical, non-toxic philosophy) — see CLAUDE.md for the
 * logo-concept reasoning.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={cn("h-8 w-8", className)}
      aria-hidden="true"
    >
      <path
        d="M12 3.5 28 3.5 36 20 28 36.5 12 36.5 4 20Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M20 10c-5 4-7 8-7 11.5A7 7 0 0 0 20 30a7 7 0 0 0 7-8.5C27 18 25 14 20 10Z"
        fill="currentColor"
      />
      <path
        d="M20 13v14"
        stroke="var(--color-cream)"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export function Logo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-ink", className)}>
      <LogoMark className={cn("text-sage", markClassName)} />
      <span className="font-display text-lg font-medium leading-none tracking-tight sm:text-xl">
        Herban Skin Bar
      </span>
    </span>
  );
}
