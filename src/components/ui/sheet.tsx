"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";

const Sheet = DialogPrimitive.Root;
const SheetTrigger = DialogPrimitive.Trigger;
const SheetClose = DialogPrimitive.Close;

function SheetContent({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-[100] bg-ink/50 backdrop-blur-sm data-[state=open]:animate-[overlay-in_0.25s_ease]" />
      <DialogPrimitive.Content
        className={cn(
          "fixed right-0 top-0 z-[101] flex h-full w-full max-w-md flex-col border-l border-ink/10 bg-cream shadow-[0_0_60px_rgba(34,31,26,0.25)] focus:outline-none data-[state=open]:animate-[sheet-in_0.3s_cubic-bezier(0.16,1,0.3,1)]",
          className
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

function SheetTitle({ className, ...props }: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      className={cn("font-display text-xl font-medium text-ink", className)}
      {...props}
    />
  );
}

export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetTitle };
