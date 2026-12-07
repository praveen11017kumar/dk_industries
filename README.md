# Harbourline Club: yacht club and marina site

A members' yacht club site: an open-water hero with the yacht crossing the
headline, race calendar and entries, membership application, events with
booking, news, marina berths, contact and a members portal. Vite + React 19 +
Tailwind 4 + `motion`, served by a Hono Worker.

```sh
bun install
bun run dev        # http://localhost:5317
bun run typecheck
bun run build
```

## Where things live

| What | Where |
| --- | --- |
| Every string, all seed data (races, events, news, tiers, rates) | `src/content.ts` |
| Photography | `public/images/*.webp`, all read through the `images` map in `src/content.ts`. They are generated placeholders: swap in your own photos with the same names, or point the map at new files. `yacht.webp` is a transparent cut-out. |
| Colour, type, radius, shadow and motion tokens | `@theme` in `src/styles.css` |
| Live style guide (tokens and every component state) | `/styleguide`, linked from the footer |
| Components | `src/components/` |
| Pages and routes | `src/pages/`, `src/routes.tsx` |
| Form rules, shared by the pages and the Worker | `src/shared/validation.ts` |
| Worker routes | `src/worker/index.ts` |

## Pages

`/` home, `/about`, `/membership`, `/membership/apply` (four-step application,
draft saved as you type), `/racing` (calendar, filters, results),
`/racing/enter`, `/events`, `/events/:slug` (booking), `/news`, `/news/:slug`,
`/marina` (rates, live estimate, berth request), `/portal` (demo sign-in, your
entries, bookings and requests, with cancel), `/contact`, `/styleguide` and a 404.

## Data

There is no database. Forms post JSON to the Worker (`/api/applications`,
`/api/race-entries`, `/api/rsvps`, `/api/berths`, `/api/contact`,
`/api/newsletter`, `/api/portal/sign-in`), which validates them with the same
rules as the page and returns `201` with a reference, `422` with field errors
or `400` for a body that isn't JSON. The visitor's entries, bookings, draft and
portal session are kept in `localStorage` under `harbourline:v1`. Connect the
handlers to email, a CRM or D1 to keep them for real. The portal sign-in is a
demo: any email with a number like `HC-1924` works.
