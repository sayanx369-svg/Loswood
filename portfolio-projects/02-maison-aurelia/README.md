# Project 02 — Maison Aurelia (`The Art of Fine Dining`)

An ultra-luxury contemporary European fine-dining restaurant concept website created as Showcase Project 02 for **Losewood**.

> **Concept Project Notice:** Maison Aurelia is a fictional restaurant concept situated in Kolkata, West Bengal, India. All menus, INR pricing, seating slots, reservation previews, private dining inquiries, and contact placeholders are demonstration content only.

## Tech Stack

- **Framework:** Next.js 16.4.6 (App Router)
- **UI Library:** React 19.3.0
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Animation:** Motion for React (`motion/react`)
- **Icons:** Lucide React

## Local Development

```bash
cd portfolio-projects/02-maison-aurelia
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification Commands

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Standalone Vercel Deployment

1. Create a new Vercel project importing the repository.
2. Set **Root Directory** to `portfolio-projects/02-maison-aurelia`.
3. Leave **Framework Preset** as `Next.js` (`npm run build` / `.next`).
4. Deploy independently without affecting the main Losewood site.

## Losewood Portfolio Integration

The ready-to-integrate Losewood portfolio data object matching `src/lib/portfolio.ts` is located at:
- `src/data/losewood-portfolio.ts`
- Cover Asset: `public/images/portfolio-cover.jpg`
- Thumbnail Asset: `public/images/menu-signature-wagyu.jpg`

## Image Licensing

- Hero, Atelier, Scallops, Wagyu/Elixir/Salon/Chef's Table studies: Custom generated editorial imagery stored locally in `public/images/`.
- Dessert (`menu-dessert-fondant.jpg`): Adapted from Saint James Club Paris chocolate dessert (Wikimedia Commons, CC BY-SA 4.0).
- Main Course (`menu-main-seabass.jpg`): Adapted from Fish course at Basement in Gothenburg (Openverse/Flickr, CC BY 2.0).
