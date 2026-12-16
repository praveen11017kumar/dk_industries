# Harbourline Club: yacht club and marina site

A members' yacht club site: an open-water hero with the yacht crossing the
headline, membership tiers, events with booking, news, marina berths, contact
and a members portal. Vite + React 19 +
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
| Every string, all seed data (events, news, tiers, rates) | `src/content.ts` |
| Photography | `public/images/`, all read through the `images` map in `src/content.ts`. They are generated placeholders: swap in your own photos with the same names, or point the map at new files. |
| Colour, type, radius, shadow and motion tokens | `@theme` in `src/styles.css` |
| Live style guide (tokens and every component state) | `/styleguide`, linked from the footer |
| Components | `src/components/` |
| Pages and routes | `src/pages/`, `src/routes.tsx` |
| Form rules, shared by the pages and the Worker | `src/shared/validation.ts` |
| Worker routes | `src/worker/index.ts` |

## Pages

`/` home, `/about`, `/membership` (tiers, fees and membership information),
`/events`, `/events/:slug` (booking), `/gallery`, `/news`, `/news/:slug`,
`/marina` (rates, live estimate, berth request), `/portal` (demo sign-in, your
entries, bookings and requests, with cancel), `/contact`, `/styleguide` and a 404.

## Data

There is no database. The contact form sends messages through Gmail SMTP to
the configured contact inbox. For the Google account configured in
`wrangler.jsonc`, enable 2-Step Verification and create an App Password.
Set that password as a Worker secret with
`npx wrangler secret put SMTP_PASSWORD` and enter it at the prompt; never put
it in source control. For local development, create the gitignored
`.dev.vars` file with the password (use the 16 characters without spaces),
then restart the dev server:

```dotenv
SMTP_PASSWORD=your-google-app-password
```

For deployment, run the `wrangler secret put` command from the project
directory for the same Cloudflare account/environment you deploy to. If you
use another SMTP account, update the SMTP username and sender in
`wrangler.jsonc`.
Other forms post JSON to the Worker (`/api/rsvps`,
`/api/berths`,
`/api/newsletter`, `/api/portal/sign-in`), which validates them with the same
rules as the page and returns `201` with a reference, `422` with field errors
or `400` for a body that isn't JSON. The visitor's bookings, berth
requests and portal session are kept in `localStorage` under `harbourline:v1`. Connect the
handlers to email, a CRM or D1 to keep them for real. The portal sign-in is a
demo: any email with a number like `HC-1924` works.
