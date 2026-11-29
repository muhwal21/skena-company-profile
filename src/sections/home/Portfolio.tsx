import { useState } from "react";
import SectionBadge from "../../components/ui/SectionBadge";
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
        className="absolute bottom-8 left-0 hidden w-44 md:block lg:w-52"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Judul */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionBadge icon="palette" className="mb-3 bg-primary/10 text-primary">
              Portfolio &amp; Karya Terpilih
            </SectionBadge>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Karya Kreatif &amp; <Highlight>Transformasi Digital</Highlight> Nyata
            </h2>
            <p className="mt-2 max-w-2xl text-base text-slate-600">
              Eksplorasi portofolio karya terpilih Skena dalam membantu brand nasional, BUMN, dan
              tech unicorn bertumbuh melalui desain, teknologi, dan strategi konten.
            </p>
          </div>
          <a
            href="#case-studies"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-bold text-slate-900 transition-colors hover:text-secondary"
          >
            <span>Jelajahi Semua Portofolio</span>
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

        {/* Info bawah */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-600 sm:text-sm md:flex-row">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-600" />
            <span>
              Proyek pilihan: Branding &amp; Design, Website Development, Social Media, dan Event
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold text-slate-700">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
              100% Original Work
            </span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-secondary">
                rocket_launch
              </span>
              High-Impact Conversions
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
