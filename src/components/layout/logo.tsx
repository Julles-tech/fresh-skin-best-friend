import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "whitespace-nowrap font-display text-sm font-medium leading-none tracking-tight text-ink sm:text-base lg:text-lg",
        className
      )}
    >
      Fresh Skin Best Friend
    </span>
  );
}
