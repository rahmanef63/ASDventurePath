# ASDventurePath

Activity-tracking dashboard for families supporting a child with ASD: daily check-ins, progress views, reports and a community board.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS with shadcn-style primitives in `components/ui/`
- Sanity Studio embedded at `app/studio/[[...tool]]`
- npm, `package-lock.json` is the only lockfile

There is no Redux, no React Query, no next-i18next, no Express, no Prisma, no PostgreSQL and no Socket.io in this repo. If you are reading a README that says otherwise, the README is wrong.

## Commands

| what | command |
|---|---|
| install | `npm ci` |
| dev | `npm run dev` |
| build | `npm run build` |
| typecheck | `npm run typecheck` |
| lint | `npm run lint` |
| env check | `npm run env:check` |

## Layout

- `app/` — routes: `page.tsx` (dashboard), `community/`, `dashboard/`, `progress/`, `reports/`, `resources/`, and the embedded Sanity Studio at `studio/[[...tool]]/`
- `components/pages/` — one directory per page surface
- `components/layout/` — shell, navigation, header
- `components/ui/` — primitives
- `lib/` — helpers
- `context/AuthContext.tsx` — auth provider, currently a stub

## Env

Copy `.env.example` to `.env.local`. `npm run env:check` fails when the lists diverge.

## Design direction

`DESIGN.md` is the source of truth for visual work.

## Guardrails

- Every interactive element has a real behaviour or it is removed. No `href="#"`, no button with no handler.
- No invented content. The dashboard must not greet a named fictional user or display fabricated counts. An empty state that says the data is not connected yet is the correct rendering.
- Every data view has three states: loading, empty, error. `app/error.tsx` and `app/loading.tsx` exist; do not remove them.
- Auth is not implemented. `context/AuthContext.tsx` is a stub and nothing imports it. Do not build features that assume a signed-in user exists.
- Never delete or overwrite without an explicit instruction from Rahman.
- Secrets never enter the repo.

## Verify a change

`npm run build && npm run typecheck && npm run env:check`

<!-- mso-local-context -->
## Local Integration & Credential Context
Before running GitHub (`git`/`gh`/API) or external provider operations, check local gitignored `mso.md` (or `.mso/mso.md`) in this repository root if present. It specifies the intended MSO integration user and connection for this project. Never commit `mso.md`, `.mso/mso.md`, or raw credentials.
