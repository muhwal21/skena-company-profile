import { useEffect } from "react";
import { useLocation } from "react-router";

// Saat pindah halaman: scroll ke atas, atau ke section #id kalau URL punya hash (misal /#faq)
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    // Tunggu sebentar sampai section selesai dirender
    const timer = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    }, 80);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
