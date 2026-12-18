import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";

// carousel pakai embla
export function useCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    duration: 22, // makin kecil makin cepat
  });
  const [state, setState] = useState({
    count: 0, // jumlah bulatan
    selected: 0, // bulatan yang aktif
    index: 0, // kartu yang aktif
    isStart: true,
    isEnd: false,
  });

  useEffect(() => {
    if (!emblaApi) return;
    // baca posisi dari embla
    const update = () =>
      setState({
        count: emblaApi.scrollSnapList().length,
        selected: emblaApi.selectedScrollSnap(),
        // di ujung kanan = kartu terakhir
        index: emblaApi.canScrollNext()
          ? emblaApi.selectedScrollSnap()
          : emblaApi.slideNodes().length - 1,
        isStart: !emblaApi.canScrollPrev(),
        isEnd: !emblaApi.canScrollNext(),
      });
    update();
    emblaApi.on("select", update).on("reInit", update);
    return () => {
      emblaApi.off("select", update).off("reInit", update);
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
