import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";

// carousel pakai embla
export function useCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const [progress, setProgress] = useState(0); // 0 awal, 1 akhir
  const [thumbWidth, setThumbWidth] = useState(25); // lebar garis (%)
  const [index, setIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    if (!emblaApi) return;
    setProgress(Math.max(0, Math.min(1, emblaApi.scrollProgress())));
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
    // di ujung kanan = kartu terakhir
    const last = emblaApi.slideNodes().length - 1;
    setIndex(emblaApi.canScrollNext() ? emblaApi.selectedScrollSnap() : last);
    // lebar garis = bagian yang kelihatan
    const view = emblaApi.rootNode().clientWidth;
    const total = emblaApi.containerNode().scrollWidth;
    setThumbWidth(total ? Math.min(100, (view / total) * 100) : 100);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    update();
    emblaApi.on("scroll", update).on("select", update).on("reInit", update);
    return () => {
      emblaApi.off("scroll", update).off("select", update).off("reInit", update);
    };
  }, [emblaApi, update]);

  // ke kartu tertentu
  const goTo = useCallback(
    (i: number) => {
      if (!emblaApi || i < 0) return;
      emblaApi.scrollTo(Math.min(i, emblaApi.scrollSnapList().length - 1));
    },
    [emblaApi],
  );

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return {
    emblaRef,
    index,
    progress,
    thumbWidth,
    isStart: !canPrev,
    isEnd: !canNext,
    prev,
    next,
    goTo,
  };
}
