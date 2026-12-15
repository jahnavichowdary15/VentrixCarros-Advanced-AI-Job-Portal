import { Navigate, useLocation } from "react-router-dom";

const css = `
  .not-found{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;
    font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:#344054;background:#f8fafc;text-align:center;padding:24px}
  .not-found h1{color:#111827;font-size:2rem}
  .not-found a{padding:10px 16px;border-radius:8px;background:#2563eb;color:#fff;text-decoration:none;font-weight:700}
`;

export default function NotFound() {
  const location = useLocation();

  // Old links such as /jobs.html or /index.html (e.g. from digest emails) keep working.
  const match = location.pathname.match(/^\/([a-z0-9-]+)\.html$/i);
  if (match) {
    const page = match[1].toLowerCase();
    return <Navigate replace to={(page === "index" ? "/" : `/${page}`) + location.search + location.hash} />;
  }

  return (
    <main className="not-found">
      <style>{css}</style>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <a href="/">Back to home</a>
    </main>
  );
}
