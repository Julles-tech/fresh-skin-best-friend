# Fresh Skin Best Friend

*Holistic esthetics, rooted in nature.*

The marketing and booking website for Fresh Skin Best Friend, a holistic
esthetics studio in Flowood, MS run by licensed esthetician and beekeeper
Jasmine. Clean, non-toxic facials, Green PEEL® organic peels, waxing, a
bridal beauty program, monthly memberships, and the Fresh Luxe Organics
product line.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![React Three Fiber](https://img.shields.io/badge/React_Three_Fiber-3D-black?logo=three.js)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Before deploying, copy `.env.example` to `.env.local` and fill in real
values — most importantly `NEXT_PUBLIC_ACUITY_URL`, which every "Book Now"
button on the site links to.

```bash
npm run build   # production build
npm run lint    # eslint
npm start       # serve the production build
```

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4, hand-built shadcn-pattern UI primitives
- **Animation:** Framer Motion
- **3D:** React Three Fiber + drei (ambient hero scene, lazy-loaded, respects reduced motion)
- **Forms:** react-hook-form + zod
- **Icons:** lucide-react

## Project Documentation

See [CLAUDE.md](./CLAUDE.md) for the full design system reference, folder
structure, reasoning behind key decisions (including the reference-site
mechanics that were replicated and the hero 3D scene's design rationale),
and — importantly — the **Placeholders / Assumptions** list of everything
that needs review before this goes live (pricing, testimonials, press
mentions, photography, booking/email integration).

## Deployment

Deploys to [Vercel](https://vercel.com/new) with no special configuration.
Set the environment variables from `.env.example` in the project settings
first.

## License

Private/proprietary — all rights reserved, Fresh Skin Best Friend.
