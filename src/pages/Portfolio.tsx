import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import PageHeader from "../components/ui/PageHeader";
import WhatsAppIcon from "../components/ui/WhatsAppIcon";
import { WHATSAPP_NUMBER } from "../data/services";
import { showcase, showcaseServices, type ShowcaseItem } from "../data/showcase";
import Seo from "../components/ui/Seo";

const PER_PAGE = 6;
const ALL = "Semua Layanan";

function ProjectModal({ item, onClose }: { item: ShowcaseItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const waText = `Halo Skena, saya tertarik dengan proyek seperti ${item.client} (${item.service}).`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.client}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-in-up w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        <img src={item.image} alt={item.client} className="aspect-video w-full object-cover" />
        <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <span className="rounded-full bg-skena-pink/10 px-3 py-1 text-xs font-semibold text-skena-pink">
              {item.service}
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-slate-900">
              {item.client}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.desc}</p>
          </div>
          <div className="flex shrink-0 gap-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-skena-navy px-5 py-3 text-sm font-bold text-white hover:bg-skena-navy-dark"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Diskusikan proyek serupa
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup"
              className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100"
            >
              <span aria-hidden="true" className="material-symbols-outlined">
                close
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Gaya halaman portofolio Purwadhika: banner, filter di samping, grid kartu, dan halaman bernomor
export default function Portfolio() {
  const [params, setParams] = useSearchParams();
  const active = params.get("layanan") ?? ALL;
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<ShowcaseItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = active === ALL ? showcase : showcase.filter((p) => p.service === active);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const items = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const count = (service: string) =>
    service === ALL ? showcase.length : showcase.filter((p) => p.service === service).length;

  const chooseService = (service: string) => {
    setParams(service === ALL ? {} : { layanan: service }, { replace: true });
    setPage(1);
  };

  const goToPage = (next: number) => {
    setPage(next);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <Seo
        title="Portofolio"
        description="Lebih dari 50 karya Skena untuk brand, instansi, dan bisnis lokal dari 9 layanan kreatif."
      />
      <PageHeader
        breadcrumb="Portofolio"
        accent="burst"
        title={
          <>
            Karya <span className="text-skena-yellow">Skena</span>
          </>
        }
        description={`${showcase.length} karya dari 9 layanan Skena untuk brand, instansi, dan bisnis lokal.`}
      />

      <section ref={gridRef} className="scroll-mt-28 bg-surface-subtle py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
          {/* Filter: dropdown di HP, daftar pilihan di desktop */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <label className="block lg:hidden">
                <span className="text-xs text-slate-500">Layanan</span>
                <select
                  value={active}
                  onChange={(e) => chooseService(e.target.value)}
                  className="mt-1 w-full bg-transparent text-sm font-bold text-skena-navy outline-none"
                >
                  {[ALL, ...showcaseServices].map((s) => (
                    <option key={s} value={s}>
                      {s} ({count(s)})
                    </option>
                  ))}
                </select>
              </label>

              <nav aria-label="Filter layanan" className="hidden lg:block">
                <p className="mb-3 px-3 font-display text-base font-bold text-slate-900">Layanan</p>
                <ul className="space-y-1">
                  {[ALL, ...showcaseServices].map((service) => {
                    const isActive = active === service;
                    return (
                      <li key={service}>
                        <button
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => chooseService(service)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                            isActive
                              ? "bg-skena-navy font-semibold text-white"
                              : "text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          <span className="leading-snug">{service}</span>
                          <span
                            className={`min-w-7 shrink-0 rounded-full px-2 py-0.5 text-center text-xs font-semibold ${
                              isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {count(service)}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          </aside>

          <div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item)}
                  className="group text-left"
                >
                  <span className="relative block overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
                    <img
                      src={item.image}
                      alt={item.client}
                      width={1280}
                      height={720}
                      loading={i < 3 ? "eager" : "lazy"}
                      fetchPriority={i === 0 ? "high" : "auto"}
                      className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-3 right-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-skena-pink shadow-sm">
                      {item.service}
                    </span>
                  </span>
                  <span className="mt-3 block font-display text-base font-bold text-slate-900 group-hover:text-skena-navy">
                    {item.client}
                  </span>
                  <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </span>
                </button>
              ))}
            </div>

            {/* Halaman bernomor */}
            {totalPages > 1 && (
              <nav aria-label="Halaman" className="mt-12 flex items-center justify-center gap-2">
                <button
                  type="button"
                  aria-label="Sebelumnya"
                  disabled={page === 1}
                  onClick={() => goToPage(page - 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition-colors hover:bg-skena-navy disabled:opacity-30"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                    chevron_left
                  </span>
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-current={n === page ? "page" : undefined}
                    onClick={() => goToPage(n)}
                    className={`h-9 w-9 rounded-full text-sm font-bold transition-colors ${
                      n === page
                        ? "bg-skena-navy text-white"
                        : "border border-slate-300 bg-white text-slate-700 hover:border-slate-900"
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  type="button"
                  aria-label="Berikutnya"
                  disabled={page === totalPages}
                  onClick={() => goToPage(page + 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition-colors hover:bg-skena-navy disabled:opacity-30"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                    chevron_right
                  </span>
                </button>
              </nav>
            )}
          </div>
        </div>
      </section>

      {selected && <ProjectModal item={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
