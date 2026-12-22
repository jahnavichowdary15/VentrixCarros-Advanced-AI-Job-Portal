import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackPageView } from "../metaPixel.js";

// Sends a PageView on first load and on every in-app page change.
export default function MetaPixel() {
  const { pathname } = useLocation();
  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);
  return null;
}
