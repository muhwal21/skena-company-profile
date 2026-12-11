import { useEffect } from "react";
import { useLocation } from "react-router";

// scroll ke atas / ke #id
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    // tunggu render
    const timer = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    }, 80);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
