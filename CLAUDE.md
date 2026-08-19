@AGENTS.md

# Fresh Skin Best Friend — Project Documentation

## 1. Project Overview

This is the production marketing/booking website for **Fresh Skin Best
Friend**, a solo-operator holistic esthetics studio in Flowood, MS run by
licensed esthetician and beekeeper Jasmine. The site exists to do one thing
well: **drive appointment bookings**
(via Acuity Scheduling), with secondary goals of selling gift certificates,
signing up monthly membership clients, and establishing trust for the Bridal
Experience program.

Industry: holistic esthetics / eco-conscious skincare spa.
Target customer: eco-minded local clients (Flowood / Jackson metro, MS) who
want clean, non-toxic skincare with a personal touch — plus three named
sub-audiences: brides, corporate wellness groups, and parents booking
kid-friendly treatments.

## 2. Guide Files & How They Were Used

Two guide files were supplied at `SKILLS/brandkit-skill.md` and
`SKILLS/frontend-skill.md` and treated as authoritative for structure,
content depth, and technical approach.

**`frontend-skill.md` (frontend-design skill):**
- Drove the two-pass process actually used: a brainstormed token system
  (color/type/layout/signature) was decided *before* any component code was
  written (see §4 below), then critiqued against the "three AI-cliché
  looks" the skill warns about (cream+terracotta+serif; near-black+acid
  accent; broadsheet hairlines) — the palette was deliberately pushed toward
  sage/honey instead of terracotta, and rounded/organic shapes instead of
  zero-radius hairline rules, specifically to avoid landing on the default.
- "The hero is a thesis" → the hero opens with the brand's actual thesis
  statement ("Beauty, rooted in nature — skincare made by someone who grows
  what's in it") over an ambient 3D honey-drop scene, not a generic stat
  block. The headline deliberately avoids restating the brand name itself
  (which now sits right next to it in the nav logo) in favor of a concrete,
  differentiating detail — Jasmine harvesting her own honey.
- "Spend your boldness in one place" → the signature element is the
  handwritten "margin note from Jasmine" motif (`ScriptNote` component, the
  Caveat script face), used sparingly against an otherwise disciplined
  editorial layout.
- Copy-writing guidance (active voice, plain verbs, name things by what the
  visitor controls) shaped every CTA and form label — e.g. "Send Message" /
  "Message sent," not "Submit."

**`brandkit-skill.md` (brandkit image-generation skill):**
This site is code, not a generated image board, so the skill was applied at
the level of *reasoning*, not literal panel output:
- **Visual mode**: selected "Luxury / Beauty / Fashion" (ivory/stone tones,
  editorial restraint, soft shadows) blended with "Dark Nature / Calm
  System" cues (organic palette, calm page labels) — the closest fit for a
  holistic, nature-rooted beauty brand.
- **Logo concept method**: originally used *Metaphor Fusion* (§3 of the
  skill) — a honeycomb hexagon (Jasmine's beekeeping) fused with a leaf cut
  into negative space. **Removed per client direction** — the business has
  no official logo, so `src/components/layout/logo.tsx` now renders a plain
  text wordmark only. The hexagon motif survives as a background/badge
  shape (`.hex-clip` in `globals.css`) since that's a generic pattern, not a
  logo, but the specific hexagon+leaf mark itself is gone from the site.
- **Color discipline**: one dominant palette (sage/honey/cream/clay), accents
  repeat across every panel/page rather than a rainbow of section-specific
  colors.
- **Anti-generic rules**: no stock people, no generic gradient blobs, no
  meaningless sparkle icons — imagery slots use art-directed gradient/hex
  placeholders in the brand palette instead, clearly marked for photo
  replacement (see Placeholders section).
- The honeycomb motif (`.hex-clip`, `.honeycomb-bg` in `globals.css`) is used
  as the "construction geometry" device the skill recommends for a
  system-based mark, repeated as a UI motif (badges, image crops, CTA band
  texture) rather than confined to a literal logo only.

## 3. Reference Site — What Was Replicated From belomed.com

Per the brief, matching belomed.com's mechanics was a hard requirement (not
its branding, copy, or imagery). What was studied and reproduced, adapted to
a single-location solo studio instead of a multi-clinic medical group:

| Belomed mechanic | Fresh Skin Best Friend equivalent |
|---|---|
| Sticky header, transparent → solid/blurred on scroll | `src/components/layout/nav.tsx` — `scrolled` state toggles `bg-cream/40` → `bg-cream/90 backdrop-blur-md` with a shadow, exactly mirroring the reference's elevation change |
| Expandable "Services" mega-menu | Desktop hover/focus flyout panel with category + one-line blurb per item, closes on route change |
| Hero banner with a promoted offer + CTA(s) | Hero headline + two CTAs ("Book Your Visit", "See the Full Menu") |
| Service-category card grid | `ServicesOverview` — 6 cards (Facials, Green PEEL®, Waxing, Bridal, Membership, Shop), each image/headline/blurb/CTA |
| Accreditation/trust badge strip | `TrustBadges` — hex-clipped credential chips under the hero |
| Testimonials carousel | `TestimonialsCarousel` — Framer Motion crossfade, dot + arrow navigation |
| Founder story section | `FounderTeaser` on Home (condensed) + full timeline on `/about` |
| Multi-location gallery | **Not replicated** — single location, so this became the Press & Community section on `/testimonials` instead (real structural analogue: a grid of "trust" cards) |
| FAQ accordion | `/faq`, Radix Accordion |
| Staged/repeating "Book" CTAs | `CtaBand` component reused at the bottom of every page |
| Card-based modular layout throughout | Same card component (`ui/card.tsx`) reused for products, testimonials, memberships, bridal packages |

Content, copy, palette, and imagery direction are 100% original to
Fresh Skin Best Friend — nothing was copied from Belo Medical Group's branding.

## 4. Design System

**Decision: light-only, no dark mode.** The brief allows skipping dark mode
when the brand direction makes light-only the clearly correct choice. This
brand's entire identity is warm cream backgrounds, sepia-toned photography,
and daylight/apiary imagery — a dark theme would require an entirely
separate, disconnected art direction for the same content and would dilute
the "rooted in nature" warmth that is the brand's core differentiator. This
is a deliberate exception, not an oversight.

### Color tokens (`src/app/globals.css`, Tailwind v4 `@theme`)

| Token | Hex | Role |
|---|---|---|
| `cream` | `#F8F4EA` | Primary background |
| `sand` | `#EFE9DA` | Secondary/alternating section background |
| `ink` | `#221F1A` | Primary text (warm black, not pure black) |
| `ink-soft` | `#4A453C` | Secondary text |
| `sage` | `#7D7D4A` | Primary brand color (confirmed from client materials) |
| `sage-dark` / `sage-light` | `#5F5F38` / `#A3A375` | Hover/tint variants |
| `honey` | `#C68A3E` | Primary accent (beekeeping tie-in), all CTAs |
| `honey-light` | `#E0B06B` | Accent tint |
| `clay` | `#8C5A3C` | Sepia/photography-adjacent accent |

### Typography (`next/font/google`, in `layout.tsx`)
- **Display — Fraunces**: a warm, soft-curved serif (variable-feeling
  weights 400–600, includes italic) for all headings. Chosen instead of a
  sharp high-contrast serif specifically to read as organic, not luxury-cold.
- **Body — Manrope**: humanist sans, rounded terminals, for all body copy
  and UI text.
- **Script — Caveat**: the signature "margin note from Jasmine" voice
  (`ui/script-note.tsx`), used sparingly (once or twice per page) as the
  page's one memorable typographic risk.

### Layout & signature element
- Rounded, organic shapes (`rounded-card` = 1.5rem, hex-clipped panels) —
  never zero-radius/hairline, to avoid the "broadsheet" AI-default look.
- Alternating cream/sand section backgrounds for rhythm, echoing the
  reference site's section pacing.
- **Signature element**: the repeated `.hex-clip` honeycomb motif (badges,
  image placeholders, gift-certificate icons) and the handwritten
  `ScriptNote`/`HandwrittenNote` asides — the two devices work together as
  the "one thing this page is remembered by." (An earlier version paired
  this with a custom hexagon+leaf logo mark; that was removed since the
  business has no official logo — see §10.)

## 5. Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router), TypeScript | Brief specified 14+; scaffolded with the latest stable release |
| Styling | Tailwind CSS v4 (CSS-first `@theme`, no `tailwind.config.js`) | Design tokens live in `globals.css` |
| UI primitives | Hand-built shadcn-pattern components (`class-variance-authority` + `tailwind-merge` + Radix primitives for Accordion/Label) in `src/components/ui/` | Full control over the custom sage/honey/cream tokens; avoided the interactive CLI installer for speed/control |
| Animation | Framer Motion (nav dropdown, mobile drawer, testimonial crossfade) | Declarative, respects `prefers-reduced-motion` via global CSS override |
| 3D | React Three Fiber + drei (`components/three/`) | See §6 |
| Forms | react-hook-form + zod (`components/sections/contact-form.tsx`) | Client validation; posts to `/api/contact` |
| Icons | lucide-react | Note: this version of lucide-react ships without brand/social icons (Instagram, Facebook were removed upstream) — replaced with small custom inline SVGs in `ui/social-icons.tsx` |

### 6. The hero 3D scene — decision record
The brief asked for a hero-section 3D/animated element "appropriate to the
industry," explicitly leaving the literal-vs-restrained call to judgment. A
literal 3D product render (e.g. a spinning serum bottle) was rejected: it
reads as generic SaaS/tech and undercuts the warm, personal "best friend"
tone. Instead, `HoneyDriftScene` renders a small number of soft, distorted
amber/sage spheres ("honey drops") gently floating with a subtle pointer
parallax — atmosphere, not a product demo. It is:
- Lazy-loaded via `next/dynamic({ ssr: false })` inside a client-only wrapper
  (`hero-scene.tsx`), so it never blocks or appears in initial HTML.
- Capped at `dpr={[1, 1.5]}` for perf.
- Fully skipped in favor of a static CSS gradient when
  `prefers-reduced-motion: reduce` is set (`use-reduced-motion.ts`, built on
  `useSyncExternalStore` rather than an effect + setState, to satisfy the
  stricter `react-hooks` lint rules that ship with this Next.js version).
- Drop positions are generated from a deterministic seeded pseudo-random
  function at module scope (not `Math.random()` during render) — this
  version's `eslint-plugin-react-hooks` treats calling `Math.random()`
  inside a component body as an impurity violation, so the scene is fully
  reproducible instead of suppressing the rule.

### Cart & service-detail flow
`/services` is organized into the six categories exactly as the client's
own booking system lists them — Body Treatment, Eyebrow Services, Facial
Treatments, Hair Removal Services, Holistic Treatments, and Organic Skin
Peel Treatments (in that order) — rather than the three broader groupings
used earlier in the build. Every line item renders as a card
(`ServiceDetailCard`) that opens a modal with the full description and, for
categories that have them, an **add-on list specific to that category**
(e.g. Hair Removal's add-ons include Turmeric Brightening and Vajacial;
Eyebrow Services' don't). Add-ons are deduplicated as shared constants in
`services.ts` (the same "Chin Wax +15min $13" object is referenced by four
different categories' add-on arrays) rather than redefined per category.
Body Treatment currently has no add-ons — the client's own booking page
didn't show any for it, which may mean there genuinely aren't any, or just
that it wasn't screenshotted; worth confirming. The Bridal Experience page
(`/bridal`) has its own `BridalPackageCard` following the same
add-ons + live total + "Add to Cart" pattern, sharing `bridalAddOns` (Ear
Candling, Sideburn Wax) from the same catalog. The modal/card totals update
live as add-ons are checked, and "Add to Cart" pushes a line item into a
global cart.

The cart (`src/lib/cart-context.tsx`) is **not React Context** — it's a
module-level store read via `useSyncExternalStore`, so any component can
call `useCart()` without a provider wrapping the tree, and it persists to
`localStorage` (synced across tabs via the `storage` event) so it survives
navigation between statically-linked pages (some CTAs across the site are
plain `<a>` tags, not `next/link`, which would otherwise drop in-memory
state on a full page load). The cart icon lives in the nav (`CartButton` in
`cart-drawer.tsx`) and opens a side `Sheet` (a Radix-Dialog-based drawer
primitive, `ui/sheet.tsx`, separate from the centered `ui/dialog.tsx` used
for service details and the "Beyond the Studio" popups).

"Continue to Booking" in the cart routes to `/book`. `BookingMock` reads
the same cart store: if it's non-empty, the service dropdown is replaced
with a read-only summary of the cart's line items (with remove buttons)
instead of asking the visitor to re-pick a service; submitting the
prototype form clears the cart, matching what a real checkout would do.

## 7. Folder Structure

```
src/
  app/                     Route segments (App Router)
    page.tsx               Home
    about/, services/, bridal/, membership/, shop/, testimonials/,
    contact/, faq/, book/  One folder per top-level page (book/ is the prototype booking flow)
    api/contact/route.ts   Contact form submission handler
    sitemap.ts, robots.ts, icon.tsx, not-found.tsx
    layout.tsx, globals.css
  components/
    layout/                Nav, Footer, Logo
    ui/                     Design-system primitives (Button, Card, Accordion, Dialog, Sheet, etc.)
    sections/               Page sections reused across routes (Hero, CtaBand, ServiceMenuSection, ServiceDetailCard, CommunityProgramCard, BookingMock, ContactForm, ...)
    cart/                   CartButton + the cart Sheet drawer
    three/                  R3F hero scene + its lazy-load wrapper
  lib/
    site-config.ts          Business info, nav structure, hours, booking URL
    cart-context.tsx        Global cart store (useSyncExternalStore, not Context — see §6)
    data/                   Services, add-ons, pricing, bridal packages, memberships, products, testimonials, FAQ — all business content lives here, not hardcoded in JSX
    utils.ts                `cn()` class-merge helper
    use-reduced-motion.ts
```

## 8. Running Locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build — verified zero errors/warnings
npm run lint     # eslint — verified clean
npm start         # serve the production build
```

### Deployment
Vercel-ready with no special configuration. Set the environment variables
from `.env.example` in the Vercel project settings before going live —
particularly `NEXT_PUBLIC_ACUITY_URL`, or every "Book Now" button will fall
back to a `mailto:` link instead of opening real booking.

## 9. Placeholders / Assumptions to Review

The brief left some fields blank or partially specified. Everything below
was invented to keep the site fully populated and should be reviewed/
replaced before launch:

- **Zip code** (`39232`) — brief gave the street address and city/state only; a plausible Flowood, MS zip was assumed.
- **Social handles** — `instagram.com/freshskinbestfriend` and `facebook.com/freshskinbestfriend` are guessed handles, not confirmed real accounts.
- **Pricing is now real**, supplied directly by the client and entered exactly as given in `src/lib/data/services.ts`, `bridal.ts`, `membership.ts`, and `products.ts` (gift certificates) — no longer placeholder ranges. Two specific figures were flagged by the client as needing confirmation and were resolved as follows, both noted here for follow-up:
  - **Oxygen Infusion Facial**: client gave two figures ("$133.54 listed / $127.97 in breakdown"). Used **$133.54** (the "listed" price) since it matches the all-in-price pattern of every other line item; confirm which is correct before launch.
  - **Full Maintenance Membership** ($175.00): the client's list didn't explicitly repeat "/month" for this tier the way it did for the others. Billed monthly here, consistent with the other three membership tiers — confirm this is correct.
- **Fresh Luxe Organics product line** — only the flagship Honey Glow Exfoliating Body Finish ($38) was named in the brief; the other four products (Calendula Cream Cleanser, Botanical Clay Mask, Rosehip Facial Oil, Chamomile Toner Mist) were invented to fill out the shop page and need real names/prices/ingredients.
- **Testimonials** (`src/lib/data/testimonials.ts`) — all five are written placeholders in the brand voice, not real client quotes. Replace with verified quotes (ideally linked to Google/Yelp reviews) before launch.
- **Press mentions** (`Jackson Free Press`, `Flowood Living Magazine`, `WLBT Mississippi Today`) — the brief claims "real local press coverage" exists, but no specific outlet, article, date, or link was supplied, and none could be verified. These are placeholder outlet names only — replace with actual coverage and links, or remove the section if no coverage exists yet.
- **Bridal package pricing/inclusions** — the $250 / $375 price points and exact inclusion lists were inferred from the brief's stated $250–$375 range.
- **Contact form email delivery** — `/api/contact` currently only `console.log`s submissions. `RESEND_API_KEY` is stubbed in `.env.example`; wire up real delivery (Resend, SendGrid, or a forward to herbanskinbar@gmail.com) before launch.
- **Acuity Scheduling URL** — `NEXT_PUBLIC_ACUITY_URL` is unset; all "Book Now" CTAs fall back to a `mailto:` link until it's provided.
- **Map** — `/contact` has a labeled placeholder box instead of a real embedded map; swap in a Google Maps iframe once ready.
- **Individual service detail pages were intentionally skipped.** With 25+ line items across Facials/Green PEEL/Waxing, per-service pages would be redundant thin content — the full menu lives on one scannable `/services` page with anchor links instead. Bridal and Membership *do* get their own pages, since those are genuinely distinct programs with their own narrative, tiers, and booking flow.
- **Gallery/Portfolio page was intentionally skipped** in favor of folding "Press & Community" into `/testimonials` — a literal before/after photo gallery isn't a great fit for facials/waxing (no dramatic before/after the way a med-spa or contractor site would have), and no real photography was supplied to populate one.
- **Most photography is still placeholder** — gradient/hex-clipped color blocks stand in for the "warm, sepia-toned, hands-on-face" photography direction described in the brief on About, Bridal, and Shop. Replace every remaining `hex-clip` gradient block with real photography before launch. **The hero portrait is real** (`public/images/jasmine-portrait.jpg`) — Jasmine's actual headshot, background-cleaned from a supplied flyer crop (the flyer's sage-green arch fill was replaced with the photo's own dark backdrop via a geometric per-row mask in `PIL`/`numpy`, not a hand paint-out) and set inside the site's own arch frame in `hero-portrait.tsx`.

## 10. Notes on Autonomous Decisions

- Chose **light-only** design over full dark-mode support (§4) — explicit, documented exception per the brief's own allowance.
- Business name handling: the brief listed "Herban Skin Bar" as the formal business name and "Fresh Skin Best Friend" as the client-facing name. Per client direction, the site now uses **"Fresh Skin Best Friend" as the sole brand name** everywhere (logo, nav, footer, page metadata, `siteConfig.legalName`) — "Herban Skin Bar" was removed from all copy. The real contact email (`herbanskinbar@gmail.com`, from the brief) was intentionally left unchanged since it's actual business data, not a brand-name reference; the site domain in metadata was updated to `freshskinbestfriend.com` as a placeholder, and the guessed Instagram/Facebook handles were updated to match.
- Replaced lucide-react's `Instagram`/`Facebook` icons (removed in the installed package version) with small custom inline SVGs rather than downgrading the icon package.
- **No custom logo mark.** An initial pass designed a hexagon+leaf mark per the brandkit skill's logo-concepting method; per client direction this was removed everywhere (nav, footer, hero portrait's corner badge, and the favicon, which reused the same leaf glyph) since the business has no official logo. `src/components/layout/logo.tsx` is now a plain text wordmark, and `src/app/icon.tsx` generates a neutral "F" monogram favicon instead of the leaf mark. The `.hex-clip` honeycomb *shape* is kept as a generic decorative motif (badges, image placeholders) since it's a pattern, not a mark.
- `gh` (GitHub CLI) was not installed in this environment — see the git/deploy instructions in the final summary for what was and wasn't completed.
