import type { Metadata } from "next";
import { Leaf, GraduationCap, Hexagon, Sprout } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScriptNote } from "@/components/ui/script-note";
import { Badge } from "@/components/ui/badge";
import { CtaBand } from "@/components/sections/cta-band";
import { communityPrograms } from "@/lib/data/testimonials";

export const metadata: Metadata = {
  title: "About Jasmine — Our Story",
  description:
    "Meet the licensed holistic esthetician and beekeeper behind Herban Skin Bar, a non-toxic skincare studio in Flowood, MS.",
};

const timeline = [
  {
    icon: GraduationCap,
    title: "Licensed & trained",
    description: "Certified holistic esthetician with continuing education in organic peel protocols and advanced extraction technique.",
  },
  {
    icon: Hexagon,
    title: "Started keeping bees",
    description: "Took up beekeeping as a hobby that became a source of raw, unfiltered honey for every product she formulates.",
  },
  {
    icon: Sprout,
    title: "Opened Herban Skin Bar",
    description: "Built a solo studio around one rule: nothing goes on your skin that Jasmine wouldn't put on her own.",
  },
  {
    icon: Leaf,
    title: "6+ years, one chair",
    description: "Still the only hands on every client, every treatment, every time — by design, not by circumstance.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-ink/10 bg-cream py-24 sm:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-honey">
                Our Story
              </p>
              <h1 className="text-balance font-display text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
                A licensed esthetician. A backyard full of bees. One honest chair.
              </h1>
              <p className="mt-6 max-w-lg text-balance leading-relaxed text-ink-soft sm:text-lg">
                Herban Skin Bar started with a frustration: most &ldquo;clean
                beauty&rdquo; is a marketing label, not a promise. Jasmine
                built her studio to actually earn that word — from the raw
                honey she harvests herself to the way she talks you out of
                treatments you don&rsquo;t need.
              </p>
              <ScriptNote className="mt-6 block">this is personal for me</ScriptNote>
            </div>
            <div className="hex-clip aspect-square w-full bg-[linear-gradient(155deg,#7d7d4a_0%,#c68a3e_55%,#8c5a3c_100%)] shadow-[0_20px_60px_rgba(125,125,74,0.25)]" />
          </div>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-sand py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="How We Got Here"
            title="Six years, one steady hand."
            description="No franchise, no rotating staff — just one esthetician who's been building the same practice since day one."
          />
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((step) => (
              <div key={step.title}>
                <div className="hex-clip mb-5 flex h-14 w-14 items-center justify-center bg-honey/15 text-clay">
                  <step.icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-lg font-medium text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-cream py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Credentials & Trust"
              title="Why clients hand her their skin."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Badge>Licensed Holistic Esthetician</Badge>
              <Badge>Professional Beekeeper</Badge>
              <Badge>Green PEEL® Certified</Badge>
              <Badge>Non-Toxic Formulation Practice</Badge>
            </div>
            <p className="mt-6 max-w-lg leading-relaxed text-ink-soft">
              Every ingredient decision — in the treatment room and in Fresh
              Luxe Organics — gets checked against a clean-formulation
              standard before it&rsquo;s used on a single client.
            </p>
          </div>
          <div>
            <SectionHeading eyebrow="Beyond the Studio" title="Community & education" />
            <div className="mt-8 space-y-6">
              {communityPrograms.map((program) => (
                <div key={program.name} className="border-l-2 border-honey pl-5">
                  <h3 className="font-display text-lg font-medium text-ink">{program.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{program.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Come see what six years of paying attention looks like."
        description="Your first visit includes a full skin consultation — no guessing, no upsell script."
      />
    </>
  );
}
