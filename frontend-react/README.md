# VentrixCarros frontend (React)

React version of the static pages in `../frontend`, built with Vite and React Router.
Every page looks and behaves the same as before and talks to the same backend.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000 (already allowed by the backend's CORS list)
npm run build      # production build in dist/
npm run preview    # serve the production build on port 3000
```

To point at a different backend, copy `.env.example` to `.env` and set `VITE_API_ORIGIN`.

## Structure

```
src/
  main.jsx                 app entry, BrowserRouter
  App.jsx                  routes (one per former .html page, lazy loaded)
  config.js                API_ORIGIN
  hooks/usePage.js         per-page title, meta description, stylesheet and setup/cleanup
  components/LinkInterceptor.jsx   same-site <a> clicks become client-side navigation
  pages/<Page>/
    <Page>.jsx             the page markup as JSX
    <Page>.css             the page's own styles (only active while the page is shown)
    <Page>.page.js         the page's behaviour (API calls, forms, rendering of lists)
  pages/NotFound.jsx       404, and redirects old links like /jobs.html -> /jobs
public/                    logo, background image, Google verification file
```

| Old file | Route |
| --- | --- |
| index.html | `/` |
| about.html, contact.html, help.html, privacy.html, terms.html | `/about`, `/contact`, `/help`, `/privacy`, `/terms` |
| login.html, signup.html | `/login`, `/signup` |
| dashboard.html, profile.html, settings.html, notifications.html | `/dashboard`, `/profile`, `/settings`, `/notifications` |
| jobs.html, saved-jobs.html, applications.html | `/jobs`, `/saved-jobs`, `/applications` |
| resume.html, cover-letter.html, interview.html, roadmap.html, salary.html | `/resume`, `/cover-letter`, `/interview`, `/roadmap`, `/salary` |

Old `.html` URLs (for example the links in job digest emails) redirect to the new routes, keeping the query string.

## How the pages work

Each page's markup is JSX, and its original logic lives in `<Page>.page.js`, which runs once when the
page mounts. Event listeners on `window`/`document` and timers are registered through helpers
passed into it, so they are removed when you leave the page, and `navigate()` uses React Router.
This kept the behaviour identical; pages can now be moved to React state and components one at a
time (shared header/footer, an `api` helper, etc.).

## Deploying on Vercel

Set the project's Root Directory to `frontend-react`; Vite is detected automatically.
`vercel.json` rewrites every path to `index.html` so routes like `/jobs` work on refresh.

## Authentication setup

### Google OAuth 2.0
1. In Google Cloud Console, configure the OAuth consent screen (`openid`, `email`, `profile`).
2. Create an **OAuth client ID** of type **Web application**.
3. Add these Authorized redirect URIs:
   - Local development: `http://localhost:5000/api/v1/auth/google/callback`
   - Production: `https://ventrixcarros-backend.onrender.com/api/v1/auth/google/callback`
4. Set `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `GOOGLE_REDIRECT_URI` in `backend/.env`.

### LinkedIn OpenID Connect
1. In the LinkedIn Developer Portal, create or open your app.
2. Under **Products**, add **Sign In with LinkedIn using OpenID Connect** (provides `openid`, `profile`, `email`).
3. Under **Auth**, add these Authorized redirect URLs:
   - Local development: `http://localhost:5000/api/v1/auth/linkedin/callback`
   - Production: `https://ventrixcarros-backend.onrender.com/api/v1/auth/linkedin/callback`
4. Set `LINKEDIN_CLIENT_ID`, `LINKEDIN_CLIENT_SECRET`, and `LINKEDIN_REDIRECT_URI` in `backend/.env`.

### Backend environment
- Set `FRONTEND_URL=http://localhost:3000` locally (or `https://ventrixcarrosai.vercel.app` in production) in `backend/.env`.
- Optional local testing without Resend: set `NODE_ENV=development` and `DEV_LOG_OTP=true` in `backend/.env` to print verification OTPs to the backend console. Keep `DEV_LOG_OTP=false` (or unset) in production.
