import { useEffect, useRef, useState } from "react";
import WhatsAppIcon from "../../components/ui/WhatsAppIcon";
import { projects } from "../../data/portfolio";
import { WHATSAPP_NUMBER } from "../../data/services";

const COMPANY_PROFILE_PDF =
  "https://downloads.ctfassets.net/vgp5nv4v00bc/6aqstgtqmL2KWSiQD30FmN/881c001aa7693293552e22839000ab52/COMPANY_PROFILE_SKENA_2025__1_.pdf";

// Gaya ala Purwadhika: satu karya disorot besar, kartu kecil di bawah untuk ganti sorotan
export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [thumbWidth, setThumbWidth] = useState(30);

  const active = projects[activeIndex];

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

  const scrollByCard = (direction: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: "smooth" });
  };

  const waText = `Halo Skena, saya tertarik dengan proyek seperti ${active.client}.`;

  return (
    <section id="portfolio-showcase" className="relative overflow-hidden bg-white pb-20">
      {/* Bagian sorotan (gelap, selebar layar) */}
      <div className="relative overflow-hidden bg-neutral-950 text-white">
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pt-16 pb-36 sm:px-6 md:grid-cols-2 lg:grid-cols-[5fr_7fr] lg:px-8 lg:pt-20">
          <div>
            <h2 className="font-display text-2xl font-bold text-skena-blue sm:text-3xl">
              Karya Skena
            </h2>

            <div key={activeIndex} className="animate-fade-in-up">
              <p className="mt-8 text-sm font-semibold text-white/70">
                {active.client}
                {active.year && <span> · {active.year}</span>}
              </p>
              <h3 className="mt-1 line-clamp-2 min-h-[4rem] font-display text-2xl leading-tight font-bold sm:min-h-[5.5rem] sm:text-4xl">
                {active.title}
              </h3>
              <span className="mt-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                {active.service}
              </span>
              <p className="mt-4 line-clamp-2 min-h-[3.25rem] text-sm leading-relaxed text-slate-300 sm:min-h-[3.25rem] sm:text-base sm:leading-relaxed">
                {active.desc}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Diskusikan Proyek Serupa
                </a>
                <a
                  href={COMPANY_PROFILE_PDF}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white hover:text-slate-900"
                >
                  Lihat Semua Karya
                </a>
              </div>
            </div>
          </div>

          {/* Halaman penuh dari PDF company profile (16:9), tampil utuh tanpa dipotong / di-zoom */}
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-2xl ring-1 ring-white/10">
            <img
              key={active.image}
              src={active.image}
              alt={`${active.client} – ${active.title}`}
              className="animate-fade-in h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Deretan kartu kecil, naik menimpa bagian sorotan */}
      <div className="relative mx-auto -mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={trackRef}
          onScroll={updateProgress}
          className="custom-scrollbar flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto pb-2"
        >
          {projects.map((project, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={project.client + project.title}
                type="button"
                data-card
                onClick={() => setActiveIndex(i)}
                className={`w-[70%] shrink-0 snap-start overflow-hidden rounded-xl bg-white text-left shadow-md transition-all sm:w-[calc(33.333%-11px)] lg:w-[calc(25%-12px)] ${
                  isActive ? "ring-2 ring-skena-navy" : "hover:-translate-y-1"
                }`}
              >
                <img
                  src={project.image}
                  alt={project.client}
                  loading="lazy"
                  className="aspect-16/9 w-full object-cover"
                />
                <span className="block p-3">
                  <span className="block font-display text-base font-bold text-slate-900">
                    {project.client}
                  </span>
                  <span className="block text-sm text-slate-500">{project.service}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Garis progres + tombol navigasi */}
        <div className="mt-6 flex items-center gap-6">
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
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition-colors hover:bg-skena-navy disabled:opacity-30"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <button
              type="button"
              aria-label="Berikutnya"
              onClick={() => scrollByCard(1)}
              disabled={progress >= 0.99}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition-colors hover:bg-skena-navy disabled:opacity-30"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
