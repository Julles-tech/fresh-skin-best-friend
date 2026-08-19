import { cn } from "@/lib/utils";

/**
 * The recurring "margin note from Jasmine" motif — a handwritten aside in the
 * brand script face, used sparingly to carry the best-friend voice.
 */
export function ScriptNote({
  children,
  className,
  rotate = "-2deg",
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block font-script text-2xl leading-none text-honey sm:text-3xl",
        className
      )}
      style={{ transform: `rotate(${rotate})` }}
    >
      {children}
    </span>
  );
}
