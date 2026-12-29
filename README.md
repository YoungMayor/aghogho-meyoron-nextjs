# Aghogho Meyoron's portfolio

One page that serves as my portfolio, résumé and about me. Next.js, fully static: no database, no forms, no server code.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
```

Set `NEXT_PUBLIC_APP_URL` to the site's address in production. Link previews, the sitemap and picture links in the JSON files use it. On Netlify it falls back to the site's own URL.

## Change what it says

Everything on the page comes from the objects in `lib/data`.

| To change                       | Edit                                                                            |
| ------------------------------- | ------------------------------------------------------------------------------- |
| Name, intro, contact            | `profile.ts`, `social_links.ts`                                                 |
| Work at Schoolville             | `projects/clients/schoolville.ts`                                               |
| Client sites                    | `projects/clients/portfolios.ts`                                                |
| Apps and games                  | `projects/personal/mobile-apps.ts`, `games.ts`                                  |
| Go tools, Dart and Flutter, npm | `projects/personal/go-cli.ts`, `dart-and-flutter-packages.ts`, `js-packages.ts` |
| Jobs, education, skills, books  | `career_history.ts`, `academic_history.ts`, `skills.ts`, `books.ts`             |
| Skill and brand logos           | `icons.ts` (devicon, simpleicons, or a file in `public/images/logos`)           |
| My own logo                     | `logo.ts`                                                                       |

`show: false` hides an item everywhere, and a lower `priority` comes first. `tagline` is the short line on the page; `description` is the long version in the JSON files. Pictures go in `public/images`.

## Data as files

Written at build time: `/profile.json` (everything, also as `.xml` and `.yaml`), `/projects.json`, `/apps.json`, `/games.json`, `/open-source.json`, `/clients.json`, `/books.json`, `/articles.json`, `/skills.json`, `/experience.json`, `/education.json` and `/socials.json`.

`/about.md` is the whole site as one Markdown page, for people and AI tools that prefer text. It is written in `lib/utils/about-markdown.ts`.

`/embeds/skills-svg` is the skills as one SVG, for a README.

## Résumé

The PDF is the home page, printed. After changing the data:

```bash
pnpm build && pnpm start
pnpm resume     # in another terminal, needs Chrome
```

## Holidays

The page dresses up on holidays. Preview one with `/?season=christmas`, or turn it off with `/?season=default`. Dates come from `@mlabshq/brand-schema`; colours and greetings are in `lib/season.ts`.

The previous site is on the `portfolio-v1` branch.
