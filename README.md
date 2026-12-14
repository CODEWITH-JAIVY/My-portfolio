# Sanjeet Kumar’s engineering portfolio

A Next.js App Router application using React, TypeScript, Tailwind CSS, Motion, Lucide and local Fontsource fonts. The API routes run on Node.js. The four case studies describe separate Java projects. All interactive examples use local React state and synthetic events.

## Local setup

Use Node.js 24 and npm. In this directory run `npm ci`, optionally copy `.env.example` to `.env.local`, then run `npm run dev`. Open http://localhost:3000. No keys are needed for the public profile requests.

- `npm run lint` checks the source and tests.
- `npm run check` checks TypeScript.
- `npm test` runs the Node test suite without external requests.
- `npm run build` produces the production site. Use `npm start` to serve it.
- After building, run `npm run e2e` with Google Chrome installed. Set `BROWSER_CHANNEL=msedge` for Microsoft Edge. The Playwright suite starts a local production server on port 3214. Screenshots go in the Playwright test-results folder.

## Editing

Update identity, profile links, education, skills, projects and prompt copy in `src/data/portfolio.ts`. Clear the activity cache when changing handles. The supplied portrait is at `public/images/sanjeet.jpeg`. Replace this file to change the homepage and activity portraits. The circular framing is controlled by CSS.

Only add an approved public PDF at `public/resume.pdf` after removing private details. This enables the download automatically. The public hiring and contact sections display the phone number in person.phone and link to the dialer. Source links for BookMyShow, LabourSearching and Contractor Jobs were checked against GitHub READMEs. No matching Markt README was confirmed. The social card and favicon are in `src/app/opengraph-image.tsx` and `src/app/icon.svg`.

## Deploy directly from GitHub to Vercel

1. Push this folder's source to GitHub. Include src, public, package.json, package-lock.json and the configuration files. Keep .env.local, node_modules, .next and .cache out of Git.
2. In Vercel choose Add New → Project and import the GitHub repository. Set Root Directory to the folder containing package.json and vercel.json. If those files are at the repository root, keep the default.
3. Use the Next.js preset, Node.js 24 and the default output directory. Leave environment variables blank and click Deploy. Vercel hosts both the pages and JavaScript API routes. No separate server or database is required.
4. Check the homepage, project demos, phone and email links. Check /api/github and /api/leetcode independently. If an upstream blocks requests from Vercel, profile links and all simulations remain available.

Vercel supplies the domain for social image URLs. SITE_URL is an optional absolute HTTPS override. Without Redis, snapshots may be lost on cold starts. For optional shared persistence, connect Upstash Redis and provide UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN. The contact form appears only if CONTACT_WEBHOOK_URL is configured. Redeploy after changing environment variables.

## How the JavaScript backend works

- The browser calls two independent GET handlers in src/app/api on first visit. These JavaScript routes run as Node.js functions. Shared profile settings come from src/data/portfolio.ts. The frontend is TypeScript.
- src/lib/cache.js checks the current snapshot and combines concurrent requests. src/lib/storage.js uses Redis for shared snapshots, a short refresh lease and an atomic write. Local development without Redis uses CACHE_DIR or .cache. On Vercel without Redis the site still runs with per-instance memory only. Configure Redis for persistence across cold starts.
- src/lib/providers.js validates public results and rejects partial or malformed responses. A failure keeps the previous data and timestamp. src/app/api/contact/route.js validates a POST and passes accepted messages to the configured webhook.

## Activity troubleshooting

Inspect /api/github and /api/leetcode separately. Each returns data and a synced Unix timestamp in milliseconds on success. The UI formats it in Asia/Kolkata. Active tabs check freshness and revalidate after five minutes. Manual refresh requests use ?refresh=1 and reuse the shared snapshot for at least one minute. Failed requests back off for at least a minute and honor longer upstream Retry-After delays. With no snapshot the route returns 503. A stale response keeps the last good timestamp. Check the host clock, storage permissions and outbound DNS if updates stop.

- GitHub uses public REST profile and paginated owned repository data. Set GITHUB_TOKEN only in server secrets for the optional GraphQL contribution calendar. Missing calendar access leaves the REST results usable. No token is sent to the browser.
- LeetCode public GraphQL access may change or be unavailable on a host. Use it only where permitted. To replace it, set LEETCODE_PROVIDER_URL to a trusted, authorized HTTPS endpoint accepting the same GraphQL POST and optionally set LEETCODE_PROVIDER_KEY for Bearer authentication. For a different schema adapt the leetcode function in src/lib/providers.js. It validates matchedUser.username and submitStatsGlobal.acSubmissionNum difficulty/count rows for All, Easy, Medium and Hard. Profile ranking is optional. No session cookies are used.
- No contest or streak values are inferred. The profile links work even while both services are down.

## Contact

CONTACT_WEBHOOK_URL enables the form and must point to a trusted private HTTPS receiver that accepts a JSON POST containing email and message. The receiver must return a successful HTTP status after accepting delivery. Test delivery before sharing the site. The route checks origin, payload size, email, message length and a honeypot, then allows one attempt per minute per proxy-provided IP. With Redis the limit is shared between functions. Without that header it uses one shared bucket. With no webhook the form stays hidden and the endpoint returns 404. Email and profile links are always available.

Keep secrets in the host environment. Do not commit .env.local, snapshots or build artifacts.

