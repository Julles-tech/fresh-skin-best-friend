"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function CommunityProgramCard({
  name,
  description,
  details,
  formUrl,
  formLabel,
}: {
  name: string;
  description: string;
  details: string;
  formUrl: string;
  formLabel: string;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group flex w-full items-start justify-between gap-4 rounded-2xl border-l-2 border-honey bg-transparent py-1 pl-5 pr-3 text-left transition-colors hover:bg-honey/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
        >
          <span>
            <span className="block font-display text-lg font-medium text-ink">{name}</span>
            <span className="mt-1.5 block text-sm leading-relaxed text-ink-soft">{description}</span>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-sage-dark">
              View details &amp; sign up
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </span>
          </span>
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>{name}</DialogTitle>
        <DialogDescription>{details}</DialogDescription>
        <Button asChild variant="honey" className="mt-6 w-full">
          <a href={formUrl} target="_blank" rel="noopener noreferrer">
            {formLabel} <ArrowUpRight className="h-4 w-4" />
          </a>
        </Button>
      </DialogContent>
    </Dialog>
  );
}
