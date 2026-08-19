import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-12 w-full rounded-xl border border-ink/15 bg-cream px-4 text-sm text-ink placeholder:text-ink-soft/50 transition-colors focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export { Input };
