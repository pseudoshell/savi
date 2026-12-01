# Savi Waters — Savidhare Minerals

A single-page storefront for Savidhare Minerals, bottlers of Savi packaged drinking
water in Vijayapura, Karnataka. Built with Next.js, React and Tailwind CSS.

## Run locally

Prerequisites: Node.js and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build (output: `.next/standalone`)
- `npm run build:check` — verification build into `.next-check/` so a running dev
  server is not disturbed
- `npm start` — serve the production build
- `npm run lint` — run ESLint

No environment variables or external API keys are required; all site content and
imagery live in `lib/savi-catalog.ts` and `public/assets/ads/`.
