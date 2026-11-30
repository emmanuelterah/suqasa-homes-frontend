# Suqasa Homes Frontend

A Next.js 16 + TypeScript monorepo with two separately deployed apps and shared packages.

| Workspace             | What it is                                                            | Port |
| --------------------- | --------------------------------------------------------------------- | ---- |
| `apps/landing`        | Public marketing site: home, about, property search with map, contact | 3000 |
| `apps/portal`         | In-house operations portal for tenants, landlords and admins          | 3001 |
| `packages/api-client` | Typed client for the FastAPI backend, one class per resource          | –    |
| `packages/types`      | API contracts and enum constants shared by everything                 | –    |
| `packages/ui`         | Design tokens, the self-hosted Poppins font, reusable components      | –    |
| `packages/utils`      | Formatting helpers (currency, dates, labels)                          | –    |

## Running

Start the backend first (it creates the shared `suqasa` Docker network), then:

```bash
cp .env.example .env
docker compose up -d --build        # landing on :3000, portal on :3001
```

For hot reload without Docker:

```bash
npm install
API_INTERNAL_URL=http://localhost:8000 npm run dev:landing
API_INTERNAL_URL=http://localhost:8000 npm run dev:portal
```

## Checks

```bash
npm run check   # typecheck, ESLint, 100-char/no-comment style check, Prettier
npm run build
```

ESLint enforces a 100 character line limit and rejects any comment that is not a JSDoc
docstring; `scripts/check-style.mjs` applies the same rules to CSS and JSON.

## Where things live

Every component has its own folder with its `.tsx`, its `.module.css` and an `index.ts`, so
a broken component is always fixed in one place.

```
apps/landing/src/
  app/           routes only: they compose components and load data
  components/    SiteHeader, PropertyCard, PropertyMap, ContactForm, …
  actions/       server actions (contact form)
  content/       static copy (company details, featured areas)
  lib/           server-only API access, env, query-string parsing

apps/portal/src/
  app/           routes only, including the /api/v1 proxy route
  features/      one folder per domain: auth, dashboard, properties, leases,
                 payments, maintenance, staff, users, profile
                 each with components/<Component>/…
  hooks/         useResource (loading data), useSubmit (actions)
  lib/           browser API client, safe redirects, form helpers
  server/        server-only code: the API proxy and env
  proxy.ts       per-request CSP nonce and the signed-out redirect
```

## Security model

- The browser never talks to the API directly. The portal's `/api/v1/*` route forwards
  allowlisted paths and headers to the API, so session cookies are first-party,
  `HttpOnly` and invisible to JavaScript. The landing site calls the API only from the
  server.
- Strict security headers on both apps; the portal uses a nonce-based
  `Content-Security-Policy` generated per request.
- Login redirects only accept `/dashboard…` paths, which prevents open redirects.
- Landlord-supplied image URLs render only if they are `https`, without a referrer, and
  never go through the Next.js image optimiser.
- Role checks in the UI are for usability; the API enforces every permission.
