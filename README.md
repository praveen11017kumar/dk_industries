# Kalyani Industries: lime products site

A company website for Kalyani Industries, featuring lime products,
applications, a gallery, company information, and contact. Vite + React 19 +
Tailwind 4, served by a Hono Worker.

```sh
bun install
bun run dev        # http://localhost:5317
bun run typecheck
bun run build
```

## Where things live

| What | Where |
| --- | --- |
| Product, company, and contact content | `src/content.ts` |
| Photography | `public/images/`, all read through the `images` map in `src/content.ts`. They are generated placeholders: swap in your own photos with the same names, or point the map at new files. |
| Colour, type, radius, shadow and motion tokens | `@theme` in `src/styles.css` |
| Live style guide (tokens and every component state) | `/styleguide`, linked from the footer |
| Components | `src/components/` |
| Pages and routes | `src/pages/`, `src/routes.tsx` |
| Form rules, shared by the pages and the Worker | `src/shared/validation.ts` |
| Worker routes | `src/worker/index.ts` |

## Pages

`/` home, `/about`, `/application`, `/business/:slug`, `/gallery`, `/products`,
`/products/:slug`, `/contact`, `/styleguide` and a 404.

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
Newsletter submissions post JSON to `/api/newsletter`; the Worker validates
them and returns a reference. Contact messages are sent to the configured
inbox through SMTP.

## Vercel

The root `vercel.json` configures Vercel to publish the built client from
`dist/client` and route the app's client-side pages to `index.html`. The
`/api/*` endpoints are served by the Cloudflare Worker and are not deployed
by this Vercel static-site configuration.
