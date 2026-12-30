# Pantheon — Canonical Book Catalog

Next.js + TypeScript web application matching the `tutor_startup` stack (Next.js 16 App Router, React 19, TypeScript 5, Tailwind CSS v4, `lucide-react`, `@radix-ui/react-dialog`, `framer-motion`).

## Structure

- `app/page.tsx` — Pantheon Discover homepage entry point.
- `app/layout.tsx` — Fonts (`Playfair Display`, `Inter`, `JetBrains Mono`) via `next/font/google` and metadata.
- `app/globals.css` — Tailwind v4 theme tokens and base styles.
- `app/data/catalog.ts` — Strictly typed canonical works, authors, ratings, and news data.
- `app/components/` — Modular React components (`TopNav`, `HeroShowcase`, `PopularAuthors`, `TopPicksCarousel`, `ReadlistCarousel`, `RatingsCarousel`, `TopNews`, `WorkModal`, `AuthModal`, `PantheonLogo`, `PantheonHome`).
- `public/assets/` — Vector logo (`pantheon-logo.svg`), hero backdrop, book covers, and author portraits.
- `public/docs/` & `docs/` — Technical documentation.
- `sql/001_schema.sql` — Reference PostgreSQL 16 schema.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```
