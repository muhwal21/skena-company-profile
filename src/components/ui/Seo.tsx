import { useEffect } from "react";

const SITE = "SKENA";

// Mengganti judul tab dan meta description sesuai halaman yang sedang dibuka
export default function Seo({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} | ${SITE}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);

  return null;
}
