import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Pages render some of their links from page code (innerHTML templates), so plain
 * <a href="/jobs"> elements are used everywhere. This turns clicks on same-site
 * links into client-side navigation instead of full page reloads.
 */
export default function LinkInterceptor() {
  const navigate = useNavigate();

  useEffect(() => {
    function onClick(event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest?.("a[href]");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      // Let the browser handle in-page anchors such as "#features".
      if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;
      // Static files such as the Google verification page.
      if (/\.[a-z0-9]+$/i.test(url.pathname) && !url.pathname.endsWith(".html")) return;

      event.preventDefault();
      navigate(url.pathname + url.search + url.hash);
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [navigate]);

  return null;
}
