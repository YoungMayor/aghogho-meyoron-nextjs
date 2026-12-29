# Instructions for coding assistants

- A fully static Next.js site (App Router, TypeScript, Tailwind CSS 4, pnpm). No API, database or forms.
- All content lives as typed objects in `lib/data`, with types in `lib/types`. Never hard-code content that belongs there.
- Styles are in `app/globals.css`, including the print styles that make the résumé.
- Keep the page visual: pictures and logos first, one short line of text each.
- Before finishing: `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.
