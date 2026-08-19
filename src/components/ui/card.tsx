import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-card border border-ink/10 bg-cream p-6 shadow-[0_1px_2px_rgba(34,31,26,0.04)] transition-shadow duration-300 hover:shadow-[0_8px_30px_rgba(34,31,26,0.08)]",
        className
      )}
    >
      {children}
    </div>
  );
}
