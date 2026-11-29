import { useState } from "react";
import SectionBadge from "../../components/ui/SectionBadge";
import WhatsAppIcon from "../../components/ui/WhatsAppIcon";
import {
  WHATSAPP_NUMBER,
  serviceFilters,
  services,
  type ServiceCategory,
} from "../../data/services";
import { serviceIllustrations } from "./serviceIllustrations";

const COMPANY_PROFILE_PDF =
  "https://downloads.ctfassets.net/vgp5nv4v00bc/6aqstgtqmL2KWSiQD30FmN/881c001aa7693293552e22839000ab52/COMPANY_PROFILE_SKENA_2025__1_.pdf";

export default function Services() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory | "all">("all");

  const visibleServices =
    activeFilter === "all" ? services : services.filter((s) => s.category === activeFilter);

  return (
    <section id="program-katalog" className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Judul + filter */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <SectionBadge icon="layers" className="mb-3 bg-secondary/20 text-primary">
            Layanan &amp; Solusi Skena
          </SectionBadge>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
            Layanan &amp; Solusi Pertumbuhan Bisnis
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Solusi holistik agensi mulai dari visual branding, platform digital modern, hingga
            akselerasi konten kreatif berdampak nyata bagi pertumbuhan brand.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {serviceFilters.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  className={`rounded-full text-sm transition-all duration-300 ${
                    isActive
                      ? "bg-primary px-5 py-2 font-bold text-white shadow-sm"
                      : "border border-slate-200 bg-white px-4 py-2 font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Kartu layanan */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {visibleServices.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:shadow-md"
            >
              <div>
                {serviceIllustrations[service.id]}
                <h3 className="mt-4 mb-3 text-xl leading-snug font-bold text-slate-900">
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
                <p className="mb-6 line-clamp-2 text-sm text-slate-600">{service.desc}</p>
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

        {/* Banner unduh company profile */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-surface-border bg-white p-6 shadow-sm md:flex-row">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/20 text-secondary-dark">
              <span className="material-symbols-outlined text-[28px]">description</span>
            </div>
            <div>
              <div className="text-base font-bold text-primary">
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
