import SectionBadge from "../../components/ui/SectionBadge";
import BrandAccent from "../../components/ui/BrandAccent";
import Highlight from "../../components/ui/Highlight";

const caseStudies = [
  {
    sector: "Perbankan Daerah",
    scope: "Branding & Design",
    title: "Bank Sulselbar: Brand Guidelines Book & Konsistensi Komunikasi Brand",
    desc: "Berangkat dari kebutuhan Bank Sulselbar untuk tampil konsisten dalam setiap komunikasi brand, Skena menyusun Brand Guidelines Book beserta materi turunannya.",
    metrics: [
      { value: "Brand Guidelines", label: "Panduan identitas brand", highlight: true },
      { value: "Prosperity Kit", label: "Materi turunan priority banking", highlight: false },
    ],
    image: "/images/case-studies/bank-sulselbar-brand-guidelines.jpg",
  },
  {
    sector: "Pemerintahan Daerah",
    scope: "Digital Activation",
    title: "Dinas Pariwisata Kota Makassar: Membangun Kehadiran Digital yang Konsisten",
    desc: "Sejak 2021, Skena mendampingi Dinas Pariwisata Kota Makassar dari identifikasi masalah, penyusunan brand guidelines digital dan social media playbook, hingga membentuk dan melatih tim digital mereka.",
    metrics: [
      { value: "Playbook Digital", label: "Brand guidelines & social media", highlight: true },
      { value: "explore.makassar", label: "Website resmi pariwisata", highlight: false },
    ],
    image: "/images/case-studies/dispar-makassar.jpg",
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="relative overflow-hidden bg-slate-900 py-20 text-white">
      <BrandAccent
        variant="wave"
        onDark
        className="absolute bottom-0 left-0 w-64 -scale-x-100 opacity-60 lg:w-96"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Judul */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionBadge icon="stars" className="mb-2 bg-secondary/20 text-secondary">
              Spotlight Kisah Sukses
            </SectionBadge>
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
              <Highlight>Hasil Nyata</Highlight> dari Kemitraan Strategis
            </h2>
          </div>
          <a
            href="#portfolio-showcase"
            className="inline-flex items-center gap-2 text-sm font-bold text-secondary transition-colors hover:text-white"
          >
            <span>Lihat Portofolio Lainnya</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </a>
        </div>

        {/* Kartu studi kasus */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {caseStudies.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-700/80 bg-slate-800/80 transition-all hover:border-secondary"
            >
              <div className="space-y-4 p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold tracking-wider text-secondary uppercase">
                    {item.sector}
                  </span>
                  <span className="rounded-full bg-slate-700 px-3 py-1 text-xs text-slate-300">
                    {item.scope}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white transition-colors group-hover:text-secondary">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">{item.desc}</p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  {item.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-slate-700 bg-slate-900/90 p-3"
                    >
                      <div
                        className={`font-display text-lg font-bold sm:text-xl ${
                          metric.highlight ? "text-secondary" : "text-white"
                        }`}
                      >
                        {metric.value}
                      </div>
                      <div className="text-xs text-slate-400">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative h-60 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
