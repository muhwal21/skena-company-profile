import WhatsAppIcon from "../../components/ui/WhatsAppIcon";
import { WHATSAPP_NUMBER, services } from "../../data/services";
import { useServiceFocus } from "../../store/serviceFocus";

const heroPhotos = [
  { src: "/images/hero/tim-skena.webp", alt: "Seluruh tim Skena di perayaan ulang tahun ke-6" },
  { src: "/images/hero/risin-creative.webp", alt: "Tim Creative & Production Skena" },
  { src: "/images/hero/risin-operational.webp", alt: "Tim Operational Skena" },
  { src: "/images/hero/risin-sales.webp", alt: "Tim Sales & Marketing Skena" },
  { src: "/images/hero/risin-people.webp", alt: "People behind Skena" },
];

export default function Hero() {
  const focusService = useServiceFocus((s) => s.focus);

  return (
    <section className="bg-surface px-4 pt-4 pb-8 sm:px-6 lg:px-8">
      {/* Kartu hero: deretan foto tim Skena di belakang, gradasi hitam dari kiri */}
      <div className="relative mx-auto flex min-h-[580px] max-w-7xl items-center overflow-hidden rounded-3xl bg-skena-navy text-white lg:min-h-[620px]">
        {/* Semua foto tim dari post "People Behind Skena", tampil utuh dan bergeser pelan */}
        {/* Di HP foto diburamkan sedikit supaya tulisan di atasnya tetap terbaca */}
        <div className="absolute inset-y-0 right-0 left-0 overflow-hidden md:left-[28%]">
          <div className="hero-track flex h-full w-max scale-105 gap-2 blur-[6px] md:scale-100 md:blur-none">
            {[...heroPhotos, ...heroPhotos].map((photo, i) => (
              <img
                key={i}
                src={photo.src}
                alt={i < heroPhotos.length ? photo.alt : ""}
                aria-hidden={i >= heroPhotos.length}
                width={1081}
                height={1351}
                loading={i === 0 ? "eager" : "lazy"}
                decoding={i === 0 ? "sync" : "async"}
                fetchPriority={i === 0 ? "high" : "auto"}
                className="aspect-4/5 h-full w-auto object-cover"
              />
            ))}
          </div>
        </div>
        <div className="absolute inset-0 bg-skena-navy/75 md:bg-transparent md:bg-linear-to-r md:from-skena-navy md:from-40% md:via-skena-navy/70 md:via-60% md:to-skena-navy/0 md:to-90%" />

        <div className="relative z-10 w-full px-6 py-14 sm:px-10 lg:px-14 lg:py-16">
          <div className="max-w-2xl space-y-6">
            <h1 className="font-display text-3xl leading-[1.18] font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Wujudkan <span className="text-secondary">ide</span> dan{" "}
              <span className="text-accent">strategi kreatif digital</span> dengan peluang
              pertumbuhan tanpa batas
            </h1>

            <p className="max-w-lg text-sm leading-relaxed font-medium text-white/80 sm:text-base">
              Skena bermitra dengan brand ternama dan perusahaan terkemuka untuk merancang identitas
              visual, kampanye digital berdampak, dan produk digital berstandar global.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {services.map((service) => (
                <a
                  key={service.id}
                  href="#program-katalog"
                  onClick={() => focusService(service.id)}
                  className="rounded-full border border-white/40 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-slate-900"
                >
                  {service.title}
                </a>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#program-katalog"
                className="inline-flex items-center gap-2 rounded-full border border-white px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white hover:text-slate-900 sm:text-base"
              >
                <span>Lihat Layanan</span>
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                  arrow_downward
                </span>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo Skena, saya ingin konsultasi.")}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-900 shadow-sm transition-colors hover:bg-whatsapp hover:text-white sm:text-base"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Hubungi Kami</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
