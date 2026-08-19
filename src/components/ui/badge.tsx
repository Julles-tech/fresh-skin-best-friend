import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "hex-clip inline-flex items-center justify-center bg-sage/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-sage-dark",
        className
      )}
    >
      {children}
    </span>
  );
}
