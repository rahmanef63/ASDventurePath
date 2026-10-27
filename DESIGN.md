# ASDventurePath — design direction

## What this is

A web interface for parents tracking a child's development after an autism diagnosis. Five screens: dashboard, progress, reports, community, resources. Today it is a shell: layout, navigation, empty states and one Sanity Studio route, with no data source behind any of them.

## Direction

A clinical notebook kept by a parent, not a consumer dashboard. Quiet ground, one mark of colour from the logo curve, generous line height, numbers set in a plain tabular face so a row of them can be read at a glance. The reference point is a hospital intake form that someone cared about designing: plain language, nothing decorative, everything legible at arm's length in a waiting room. Warmth comes from the writing, not from the surface.

## Palette

| token | value | use |
|---|---|---|
| `--background` | `0 0% 100%` (`#ffffff`) | page ground, light |
| `--foreground` | `0 0% 3.9%` (`#0a0a0a`) | body text, 19.8:1 on `--background` |
| `--muted-foreground` | `0 0% 45.1%` (`#737373`) | secondary text, 4.74:1 on `--background` |
| `--primary` | `0 0% 9%` (`#171717`) | filled buttons, active tab; `#fafafa` on it is 17.18:1 |
| `--background` (dark) | `0 0% 3.9%` (`#0a0a0a`) | page ground, dark |
| `--foreground` (dark) | `0 0% 98%` (`#fafafa`) | body text, 18.97:1 on dark ground |
| `--muted-foreground` (dark) | `0 0% 63.9%` (`#a3a3a3`) | secondary text, 7.85:1 on dark ground |

`--muted-foreground` on `--muted` (`#737373` on `#f5f5f5`) is 4.35:1, so secondary text never sits on a muted panel; it sits on the page ground.

One accent exists outside the token set: the blue of the logo curve, `#157aff`, 3.99:1 on white and 4.96:1 on the dark ground. It appears only inside the logo mark, never as text colour and never as a background.

Every colour in the code comes from this table. A literal hex in a component is a bug.

## Type

- Display and body: Inter, loaded via `next/font/google`. Chosen for numeral legibility at small sizes: this interface will show counts, percentages and dates in tables, and Inter's tabular figures line up where a geometric sans does not.
- Scale: `text-4xl` 36px page titles, `text-2xl` 24px section titles inside an error or not-found screen, `text-lg` 18px card titles, `text-sm` 14px secondary text, 16px body default. Nothing below 14px; the shadcn `text-xs` is not used in the app's own components.

## Dial

```
ENERGY  1   /* quiet document: no hero, no gradient, no illustration */
RHYTHM  2   /* consistent card-and-tab rhythm, one break where content differs */
MOTION  1   /* focus and hover only, plus the logo stroke loader */
```

Per surface: `app screens: ENERGY 1 / RHYTHM 2 / MOTION 1 · /studio: Sanity's own, untouched`.

## Motion

Nothing moves except focus rings, hover states, the Radix sheet slide on mobile navigation, and the `LogoLoader` stroke-draw used as the Suspense fallback. No `prefers-reduced-motion` guard is needed for those, because none of them animate continuously or on scroll. If a scroll-triggered reveal is ever added, it needs a reduced-motion guard in the same commit.

## Allowed

- Tabs as the way to split one subject into views (dashboard, progress, reports), because each surface genuinely has four or three different questions to ask of the same data.
- Empty states with a full sentence explaining what will fill them. The honesty is the design here.
- A single wide card for a page whose only content is a message, rather than stretching a grid to fill the viewport.
- Dark mode as a real toggle, because a parent may open this at night.

## Forbidden

- Fabricated social proof: no testimonial, logo cloud, statistic or rating that is not backed by a real row or an explicit demo flag.
- Invented people: no avatar with a stock portrait, no handle, no quoted post, no "Welcome back, <name>" until a signed-in user exists.
- Decorative gradient behind content that is not doing any work.
- Sparkle icon as a stand-in for "AI".
- Auto-advancing carousel without a pause control.
- Text below 14px in the app's own components.
- Em dash in shipped copy.
- A button or link with no destination. `href="#"` is a defect.

## Where it lives

`app/globals.css` defines every token above under `@layer base`; `tailwind.config.ts` maps them to utility names. `components/ui/` is shadcn output, kept as generated.
