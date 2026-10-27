# ASDventurePath

An interface for parents tracking a child's development after an autism diagnosis. Five screens: dashboard, progress, reports, community, resources. A Sanity Studio is mounted at `/studio`.

The screens exist. The data behind them does not. Every data view renders an empty state that names what will fill it, rather than a sample that looks real.

## Stack

Read from `package.json`. Anything not listed here is not installed.

- Next.js 15.0.3 (App Router), React 18.2
- TypeScript 5 (`strict`), Tailwind CSS 3.4, shadcn/ui on Radix primitives
- Sanity 3.64 + `next-sanity` for the `/studio` route. `sanity/schemaTypes/index.ts` registers zero document types, so the studio opens with no content model.
- next-themes for the light/dark toggle
- bun, with `bun.lock` as the only lockfile

There is no Redux, no React Query, no next-i18next, no Express server, no database, no Prisma, no Socket.io and no AI service. `next-auth` is in `dependencies` but no file imports it.

## Run locally

```sh
bun install
cp .env.example .env.local   # fill in the Sanity project id and dataset for /studio
bun run dev
```

Open the URL Next.js prints. Production:

```sh
bun run build
bun run start
```

## Scripts

| what | command |
|---|---|
| dev | `bun run dev` |
| build | `bun run build` |
| start | `bun run start` |
| lint | `bun run lint` (`next lint`) |
| typecheck | `bun run typecheck` (`tsc --noEmit`) |
| env check | `bun run env:check` |

There is no test script.

## Routes

| route | file | state |
|---|---|---|
| `/` | `app/page.tsx` | Landing card describing the app and linking to the dashboard |
| `/dashboard` | `app/dashboard/page.tsx` | Tabs over empty states: no goals, behaviour or assessment data |
| `/progress` | `app/progress/page.tsx` | Milestones, skills, therapy: empty states |
| `/reports` | `app/reports/page.tsx` | Summary, behaviour, progress: empty states |
| `/community` | `app/community/page.tsx` | Empty state; no store, so no composer and no feed |
| `/resources` | `app/resources/page.tsx` | Empty state; there is no content collection |
| `/studio` | `app/studio/[[...tool]]/page.tsx` | Sanity Studio, mounted, no schemas |

`app/error.tsx`, `app/not-found.tsx` and `app/loading.tsx` cover the error, 404 and loading boundaries.

## Code map

```
app/                     routes, layout, error/not-found/loading boundaries
components/pages/        one folder per route; each page's sections live beside it
components/layout/       Navigation (responsive header), LogoLoader (Suspense fallback)
components/ui/           shadcn/ui output, generated
components/empty-state.tsx
lib/utils.ts             cn() class merge helper
sanity/                  client, image, live, schemaTypes, structure
scripts/env-check.mjs    env name diff
public/logo/             light and dark logo marks
```

## Env

`.env.example` declares the three names the code reads:

- `NEXT_PUBLIC_SANITY_PROJECT_ID`: required by `sanity/env.ts`, throws if unset
- `NEXT_PUBLIC_SANITY_DATASET`: required by `sanity/env.ts`, throws if unset
- `NEXT_PUBLIC_SANITY_API_VERSION`: optional, defaults to `2024-11-17`

`bun run env:check` fails if the code reads a name `.env.example` does not declare.

## Design direction

`DESIGN.md` holds the palette with computed contrast ratios, the type scale and the ENERGY/RHYTHM/MOTION dials. Read it before any visual change.

## What is not implemented

- Any persistence. Nothing is stored between requests.
- Any authentication. There is no provider, no session, no user model in code.
- Any content in Sanity. The schema list is empty.
- Any test. The repo ships no test command.
- The AI, compliance and deployment plans the earlier version of this README described.

## Provenance

This repository is a fork of [rahmanef63/ASDventurePath](https://github.com/rahmanef63/ASDventurePath). Preserve applicable upstream license terms and notices when changing or redistributing the project.