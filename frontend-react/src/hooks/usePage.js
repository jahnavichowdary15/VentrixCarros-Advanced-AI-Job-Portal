import { useLayoutEffect } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Per-page setup shared by every page component:
 * - sets the document title and meta description
 * - injects the page's own stylesheet while the page is mounted (pages were
 *   separate HTML files, so their CSS must not leak into one another)
 * - runs the page's behaviour once, and cleans up its listeners and timers on unmount
 */
export function usePage({ title, description, css, bodyClass, setup }) {
  const routerNavigate = useNavigate();

  useLayoutEffect(() => {
    let disposed = false;

    if (title) document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    const previousDescription = meta?.getAttribute("content");
    if (description) {
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "description";
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }

    const style = document.createElement("style");
    style.dataset.page = title || "page";
    style.textContent = css || "";
    document.head.appendChild(style);

    const previousBodyClass = document.body.className;
    document.body.className = bodyClass || "";
    const hashTarget = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (hashTarget) hashTarget.scrollIntoView();
    else window.scrollTo(0, 0);

    const listeners = [];
    const timeouts = new Set();
    const intervals = new Set();

    const listen = (target, type, handler, options) => {
      // The document and window have already loaded in a single-page app.
      if ((type === "DOMContentLoaded" && target === document) || (type === "load" && target === window)) {
        if (document.readyState !== "loading") {
          queueMicrotask(() => { if (!disposed) handler.call(target, new Event(type)); });
          return;
        }
      }
      target.addEventListener(type, handler, options);
      listeners.push([target, type, handler, options]);
    };
    const unlisten = (target, type, handler, options) => target.removeEventListener(type, handler, options);

    const timers = {
      setTimeout: (fn, ms, ...args) => {
        const id = window.setTimeout(() => { timeouts.delete(id); if (!disposed) (typeof fn === "function" ? fn(...args) : null); }, ms);
        timeouts.add(id);
        return id;
      },
      setInterval: (fn, ms, ...args) => {
        const id = window.setInterval(() => { if (!disposed) fn(...args); }, ms);
        intervals.add(id);
        return id;
      },
      clearTimeout: id => { timeouts.delete(id); window.clearTimeout(id); },
      clearInterval: id => { intervals.delete(id); window.clearInterval(id); },
    };

    // Navigation for page code. Internal paths use the router; external URLs do a full load.
    const go = (to, options) => {
      if (disposed) return;
      const url = new URL(String(to), window.location.href);
      if (url.origin === window.location.origin) {
        routerNavigate(url.pathname + url.search + url.hash, options);
      } else if (options?.replace) {
        window.location.replace(url.href);
      } else {
        window.location.href = url.href;
      }
    };
    const navigate = (to) => go(to);
    navigate.replace = (to) => go(to, { replace: true });

    if (setup) {
      try {
        setup({ navigate, listen, unlisten, timers });
      } catch (error) {
        console.error(`Error while setting up page "${title}":`, error);
      }
    }

    return () => {
      disposed = true;
      listeners.forEach(([target, type, handler, options]) => target.removeEventListener(type, handler, options));
      timeouts.forEach(id => window.clearTimeout(id));
      intervals.forEach(id => window.clearInterval(id));
      style.remove();
      document.body.className = previousBodyClass;
      document.body.style.overflow = "";
      if (meta && previousDescription != null) meta.setAttribute("content", previousDescription);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}
