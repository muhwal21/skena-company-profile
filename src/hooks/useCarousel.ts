import { useCallback, useEffect, useRef, useState } from "react";

// Logika carousel geser yang dipakai bersama (Layanan & Karya di beranda).
// Pakai: pasang trackRef + onScroll di baris kartu, beri tiap kartu atribut data-card,
// lalu kirim nilai lainnya ke <CarouselControls />.
export function useCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0); // 0 = paling kiri, 1 = paling kanan
  const [thumbWidth, setThumbWidth] = useState(25); // lebar garis hitam dalam persen

  // Jarak geser satu kartu = lebar kartu + jarak antar kartu (diambil dari class gap-*)
  const getStep = useCallback(() => {
    const el = trackRef.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return 0;
    return card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
  }, []);

  // Hitung ulang lebar dan posisi garis setiap kali baris digeser atau layar berubah ukuran
  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setThumbWidth((el.clientWidth / el.scrollWidth) * 100);
    setProgress(maxScroll > 0 ? el.scrollLeft / maxScroll : 0);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  // Geser satu kartu: 1 = ke kanan, -1 = ke kiri
  const scrollByCard = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({ left: direction * getStep(), behavior: "smooth" });
  };

  return {
    trackRef,
    update,
    getStep,
    scrollByCard,
    progress,
    thumbWidth,
    isStart: progress <= 0,
    isEnd: progress >= 0.99,
  };
}
