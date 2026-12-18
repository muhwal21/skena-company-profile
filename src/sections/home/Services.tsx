import { useEffect, useState } from "react";
import Highlight from "../../components/ui/Highlight";
import WhatsAppIcon from "../../components/ui/WhatsAppIcon";
import { COMPANY_PROFILE_PDF } from "../../data/company";
import {
  WHATSAPP_NUMBER,
  serviceCategories,
  services,
  type ServiceCategory,
} from "../../data/services";
import { serviceIllustrations } from "./serviceIllustrations";
import BrandAccent from "../../components/ui/BrandAccent";
import { useServiceFocus } from "../../store/serviceFocus";
import CarouselControls from "../../components/ui/CarouselControls";
import { useCarousel } from "../../hooks/useCarousel";

export default function Services() {
  const carousel = useCarousel();
  const { index, goTo } = carousel;
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("branding");

  // kategori ikut kartu aktif
  useEffect(() => {
    const current = services[index];
    if (current) setActiveCategory(current.category);
  }, [index]);

  // klik chip kategori
  const goToCategory = (category: ServiceCategory) => {
    goTo(services.findIndex((s) => s.category === category));
    setActiveCategory(category);
  };

  // fokus dari hero/navbar/footer
  const focusTarget = useServiceFocus((s) => s.target);
  const clearFocus = useServiceFocus((s) => s.clear);
  useEffect(() => {
    if (!focusTarget) return;
    goTo(services.findIndex((s) => s.id === focusTarget));
    clearFocus();
  }, [focusTarget, clearFocus, goTo]);

  return (
    <section id="program-katalog" className="relative overflow-hidden bg-surface py-20">
      <BrandAccent
        variant="rings"
        className="absolute top-1 -right-3 w-16 -scale-x-100 md:top-10 md:right-0 md:w-36 lg:w-44"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Judul */}
        <div className="mb-10 max-w-3xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Pilihan <Highlight>layanan</Highlight> Skena
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Dari branding sampai event, semuanya bisa dikerjakan bersama satu tim.
          </p>
        </div>

        {/* chip kategori */}
        <div className="custom-scrollbar mb-6 flex scrollbar-none gap-2 overflow-x-auto pb-1">
          {serviceCategories.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => goToCategory(cat.value)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-skena-navy font-semibold text-white"
                    : "border border-slate-300 bg-white font-medium text-slate-700 hover:border-skena-navy hover:text-skena-navy"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* kartu */}
        <div ref={carousel.emblaRef} className="-mx-1 overflow-hidden px-1 pb-2">
          <div className="flex gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                className="flex w-[80%] shrink-0 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:shadow-md sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
              >
                <div>
                  {serviceIllustrations[service.id]}
                  <h3 className="mt-4 mb-3 font-display text-lg leading-snug font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full border border-slate-700 px-3 py-1 text-xs font-medium text-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {service.desc}
                  </p>
                </div>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(service.waText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto flex w-full items-center justify-center gap-2 rounded-full bg-skena-navy px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp"
                >
                  <WhatsAppIcon />
                  <span>Hubungi Kami</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* navigasi */}
        <CarouselControls
          className="mt-8"
          count={carousel.count}
          selected={carousel.selected}
          onSelect={carousel.goTo}
          isStart={carousel.isStart}
          isEnd={carousel.isEnd}
          onPrev={carousel.prev}
          onNext={carousel.next}
        />

        {/* unduh compro */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-surface-border bg-white p-6 shadow-sm md:flex-row">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/20 text-secondary-dark">
              <span aria-hidden="true" className="material-symbols-outlined text-[28px]">
                description
              </span>
            </div>
            <div>
              <div className="text-base font-bold text-slate-900">
                Unduh Company Profile &amp; Portfolio Skena (PDF)
              </div>
              <div className="text-xs text-slate-500">
                Dapatkan dokumen lengkap profil agensi, metodologi kerja, dan showcase studi kasus
                terpilih.
              </div>
            </div>
          </div>
          <a
            href={COMPANY_PROFILE_PDF}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-skena-navy px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-skena-navy-dark"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
              download
            </span>
            <span>Unduh Company Profile</span>
          </a>
        </div>
      </div>
    </section>
  );
}
