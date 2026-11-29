import BrandAccent from "../../components/ui/BrandAccent";

const serviceTags = [
  "Branding & Design",
  "Social Media Management",
  "KOL/Influencer Marketing",
  "Website Development",
  "Video Marketing",
  "Documentation",
  "Digital Feature",
  "Event Management",
  "Collaboration/Partnership",
];

export default function Hero() {
  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden bg-surface text-slate-900 lg:min-h-[640px]">
      {/* Aksen Skena muncul dari pojok kanan bawah layar */}
      <BrandAccent
        variant="wave"
        className="absolute right-0 bottom-10 hidden w-96 sm:block lg:w-[600px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl space-y-6">
          <h1 className="font-display text-3xl leading-[1.18] font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Wujudkan <span className="text-secondary-dark">ide</span> dan{" "}
            <span className="text-accent">strategi kreatif digital</span> dengan peluang pertumbuhan
            tanpa batas
          </h1>

          <p className="max-w-lg text-sm leading-relaxed font-medium text-slate-600 sm:text-base">
            Skena bermitra dengan brand ternama dan perusahaan terkemuka untuk merancang identitas
            visual, kampanye digital berdampak, dan produk digital berstandar global.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {serviceTags.map((tag) => (
              <span
                key={tag}
                className="cursor-pointer rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-900"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="space-y-4 pt-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-extrabold tracking-wider text-accent uppercase">
              <span className="font-bold text-slate-700">With</span>
              <span>Creative Excellence</span>
              <span className="text-base text-accent">✦</span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#program-katalog"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-900 bg-white px-6 py-3 text-sm font-bold text-slate-900 transition-all hover:bg-slate-900 hover:text-white sm:text-base"
              >
                <span>Lihat Layanan</span>
                <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
              </a>
              <a
                href="https://wa.me/628114220204"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-skena-navy px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-skena-navy-dark sm:text-base"
              >
                <span className="material-symbols-outlined text-[20px] text-white">chat</span>
                <span>Hubungi Kami</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
