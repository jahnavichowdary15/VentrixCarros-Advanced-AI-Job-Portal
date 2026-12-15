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
