import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";

// carousel pakai embla
export function useCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const [state, setState] = useState({ progress: 0, index: 0, isStart: true, isEnd: false });

  useEffect(() => {
    if (!emblaApi) return;
    // baca posisi dari embla
    const update = () =>
      setState({
        progress: Math.min(1, Math.max(0, emblaApi.scrollProgress())),
        // di ujung kanan = kartu terakhir
        index: emblaApi.canScrollNext()
          ? emblaApi.selectedScrollSnap()
          : emblaApi.slideNodes().length - 1,
        isStart: !emblaApi.canScrollPrev(),
        isEnd: !emblaApi.canScrollNext(),
      });
    update();
    emblaApi.on("scroll", update).on("select", update).on("reInit", update);
    return () => {
      emblaApi.off("scroll", update).off("select", update).off("reInit", update);
    };
  }, [emblaApi]);

  return {
    emblaRef,
    ...state,
    prev: () => emblaApi?.scrollPrev(),
    next: () => emblaApi?.scrollNext(),
    goTo: (i: number) => emblaApi?.scrollTo(i),
  };
}
