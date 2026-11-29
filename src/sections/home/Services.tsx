import { useEffect, useRef, useState } from "react";
import SectionBadge from "../../components/ui/SectionBadge";
import Highlight from "../../components/ui/Highlight";
import WhatsAppIcon from "../../components/ui/WhatsAppIcon";
import { WHATSAPP_NUMBER, services } from "../../data/services";
import { serviceIllustrations } from "./serviceIllustrations";
import BrandAccent from "../../components/ui/BrandAccent";

const COMPANY_PROFILE_PDF =
  "https://downloads.ctfassets.net/vgp5nv4v00bc/6aqstgtqmL2KWSiQD30FmN/881c001aa7693293552e22839000ab52/COMPANY_PROFILE_SKENA_2025__1_.pdf";

export default function Services() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [thumbWidth, setThumbWidth] = useState(25);

  // Hitung posisi garis progres sesuai posisi scroll
  const updateProgress = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setThumbWidth((el.clientWidth / el.scrollWidth) * 100);
    setProgress(maxScroll > 0 ? el.scrollLeft / maxScroll : 0);
  };

  useEffect(() => {
    updateProgress();
    window.addEventListener("resize", updateProgress);
    return () => window.removeEventListener("resize", updateProgress);
  }, []);

  // Geser satu kartu ke kiri/kanan
  const scrollByCard = (direction: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <section id="program-katalog" className="relative overflow-hidden bg-surface py-20">
      <BrandAccent
        variant="rings"
        className="absolute top-10 right-0 hidden w-36 -scale-x-100 md:block lg:w-44"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Judul */}
        <div className="mb-10 max-w-3xl">
          <SectionBadge icon="layers" className="mb-3 bg-secondary/20 text-primary">
            Layanan &amp; Solusi Skena
          </SectionBadge>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Layanan &amp; Solusi <Highlight>Pertumbuhan Bisnis</Highlight>
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Solusi holistik agensi mulai dari visual branding, platform digital modern, hingga
            akselerasi konten kreatif berdampak nyata bagi pertumbuhan brand.
          </p>
        </div>

        {/* Baris kartu (bisa digeser) */}
        <div
          ref={trackRef}
          onScroll={updateProgress}
          className="custom-scrollbar -mx-1 flex snap-x snap-mandatory [scrollbar-width:none] gap-6 overflow-x-auto px-1 pb-2"
        >
          {services.map((service) => (
            <div
              key={service.id}
              data-card
              className="flex w-[80%] shrink-0 snap-start flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:shadow-md sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
            >
              <div>
                {serviceIllustrations[service.id]}
                <h3 className="mt-4 mb-3 text-lg leading-snug font-bold text-slate-900">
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
                <p className="mb-6 line-clamp-3 text-sm text-slate-600">{service.desc}</p>
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(service.waText)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-auto flex w-full items-center justify-center gap-2 rounded-lg bg-[#008f4c] px-4 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#007a41]"
              >
                <WhatsAppIcon />
                <span>Hubungi Kami</span>
              </a>
            </div>
          ))}
        </div>

        {/* Garis progres + tombol navigasi */}
        <div className="mt-8 flex items-center gap-6">
          <div className="relative h-0.5 flex-1 bg-slate-300">
            <div
              className="absolute top-0 h-full bg-slate-900 transition-[left] duration-150"
              style={{ width: `${thumbWidth}%`, left: `${progress * (100 - thumbWidth)}%` }}
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Sebelumnya"
              onClick={() => scrollByCard(-1)}
              disabled={progress <= 0}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition-opacity hover:bg-primary disabled:opacity-30"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <button
              type="button"
              aria-label="Berikutnya"
              onClick={() => scrollByCard(1)}
              disabled={progress >= 0.99}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition-opacity hover:bg-primary disabled:opacity-30"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </div>
        </div>

        {/* Banner unduh company profile */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-surface-border bg-white p-6 shadow-sm md:flex-row">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/20 text-secondary-dark">
              <span className="material-symbols-outlined text-[28px]">description</span>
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
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white shadow transition-all hover:bg-primary"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>Unduh Company Profile</span>
          </a>
        </div>
      </div>
    </section>
  );
}
