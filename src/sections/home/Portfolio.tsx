import { useState } from "react";
import BrandAccent from "../../components/ui/BrandAccent";
import Highlight from "../../components/ui/Highlight";
import {
  portfolioFilters,
  projects,
  type PortfolioCategory,
  type Project,
} from "../../data/portfolio";

// Ulangi item sampai cukup panjang, lalu gandakan supaya animasi marquee menyambung mulus
function buildMarquee(items: Project[]) {
  if (items.length === 0) return [];
  let filled = [...items];
  while (filled.length < 6) filled = [...filled, ...items];
  return [...filled, ...filled];
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative h-48 w-72 shrink-0 overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-md sm:w-80">
      <img
        src={project.image}
        alt={project.title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/80 via-black/20 to-transparent p-4">
        <span className="text-[11px] font-bold tracking-wider text-secondary uppercase">
          {project.label}
        </span>
        <h4 className="text-sm font-bold text-white">{project.title}</h4>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory | "all">("all");

  const filtered =
    activeFilter === "all" ? projects : projects.filter((p) => p.category === activeFilter);

  // Semua proyek: pakai pembagian baris asli. Saat difilter: dibagi selang-seling.
  const rowOne =
    activeFilter === "all"
      ? filtered.filter((p) => p.row === 1)
      : filtered.filter((_, i) => i % 2 === 0);
  const rowTwo =
    activeFilter === "all"
      ? filtered.filter((p) => p.row === 2)
      : filtered.filter((_, i) => i % 2 === 1);

  const marqueeOne = buildMarquee(rowOne);
  const marqueeTwo = buildMarquee(rowTwo.length > 0 ? rowTwo : rowOne);

  return (
    <section
      id="portfolio-showcase"
      className="relative overflow-hidden border-b border-surface-border bg-white py-20"
    >
      <BrandAccent
        variant="zigzag"
        className="absolute right-0 bottom-8 hidden w-44 -scale-x-100 md:block lg:w-52"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Judul */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              <Highlight>Karya</Highlight> Skena untuk brand-brand ini
            </h2>
            <p className="mt-2 max-w-2xl text-base text-slate-600">
              Beberapa proyek pilihan untuk brand nasional, BUMN, dan instansi pemerintahan.
            </p>
          </div>
          <a
            href="#case-studies"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-bold text-slate-900 transition-colors hover:text-secondary"
          >
            <span>Lihat kisah sukses</span>
            <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
              arrow_forward
            </span>
          </a>
        </div>

        {/* Filter */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
          {portfolioFilters.map((filter) => {
            const isActive = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-full px-5 py-2 text-sm transition-all duration-300 ${
                  isActive
                    ? "bg-primary font-semibold text-white shadow-sm"
                    : "border border-slate-200 bg-white font-medium text-slate-700 hover:border-primary hover:bg-slate-50 hover:text-primary"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Marquee 2 baris */}
        <div className="w-full overflow-hidden">
          <div className="marquee-container marquee-fade-mask relative w-full space-y-4 overflow-hidden py-2">
            <div className="flex overflow-hidden">
              <div key={`left-${activeFilter}`} className="animate-marquee-left flex gap-4">
                {marqueeOne.map((project, i) => (
                  <ProjectCard key={`${project.title}-${i}`} project={project} />
                ))}
              </div>
            </div>
            <div className="flex overflow-hidden">
              <div key={`right-${activeFilter}`} className="animate-marquee-right flex gap-4">
                {marqueeTwo.map((project, i) => (
                  <ProjectCard key={`${project.title}-${i}`} project={project} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
