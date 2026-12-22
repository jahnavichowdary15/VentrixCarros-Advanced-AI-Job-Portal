// Meta (Facebook) Pixel. Set VITE_META_PIXEL_ID to turn it on; with no ID nothing loads.
// Only standard events are sent, never names, emails, phone numbers or resume data.
const PIXEL_ID = String(import.meta.env.VITE_META_PIXEL_ID || "").trim();

let started = false;
let lastPath = "";

function start() {
  if (started || !PIXEL_ID || typeof window === "undefined") return started;
  if (!/^\d{6,20}$/.test(PIXEL_ID)) {
    console.warn("VITE_META_PIXEL_ID should be the numeric Pixel ID from Meta Events Manager.");
    return false;
  }

  /* Meta's base code, adapted to a module. */
  if (!window.fbq) {
    const fbq = function (...args) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    };
    if (!window._fbq) window._fbq = fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  window.fbq("init", PIXEL_ID);
  started = true;
  return true;
}

export function trackPageView(path) {
  if (!start() || path === lastPath) return;
  lastPath = path;
  window.fbq("track", "PageView");
}

export function trackEvent(name, params) {
  if (!start()) return;
  if (params) window.fbq("track", name, params);
  else window.fbq("track", name);
}
