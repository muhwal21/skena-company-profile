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
    <section className="relative w-full overflow-hidden bg-surface pt-16 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex min-h-[560px] items-center overflow-hidden rounded-3xl bg-[#0b0f19] shadow-2xl lg:min-h-[620px]">
          {/* Gambar latar + gradasi gelap dari kiri */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <img
              src="/images/team-office.jpg"
              alt="Tim Skena berkolaborasi di kantor"
              className="h-full w-full object-cover object-right"
            />
            <div className="absolute inset-0 bg-linear-to-r from-black via-black/90 to-transparent" />
          </div>

          {/* Aksen Skena pojok kanan bawah */}
          <BrandAccent
            variant="wave"
            className="absolute right-0 bottom-0 z-10 hidden w-72 sm:block lg:w-[420px]"
          />

          {/* Konten */}
          <div className="relative z-10 max-w-2xl space-y-6 px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
            <h1 className="font-display text-3xl leading-[1.18] font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Wujudkan <span className="text-amber-400">ide</span> dan{" "}
              <span className="text-accent">strategi kreatif digital</span> dengan peluang
              pertumbuhan tanpa batas
            </h1>

            <p className="max-w-lg text-sm leading-relaxed font-medium text-slate-300 sm:text-base">
              Skena bermitra dengan brand ternama dan perusahaan terkemuka untuk merancang identitas
              visual, kampanye digital berdampak, dan produk digital berstandar global.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {serviceTags.map((tag) => (
                <span
                  key={tag}
                  className="cursor-pointer rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="space-y-4 pt-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white/10 px-3 py-1 text-xs font-extrabold tracking-wider text-rose-300 uppercase">
                <span className="font-bold text-slate-200">With</span>
                <span>Creative Excellence</span>
                <span className="text-base text-accent">✦</span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#program-katalog"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/80 bg-white/10 px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-white hover:text-slate-950 sm:text-base"
                >
                  <span>Lihat Layanan</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
                </a>
                <a
                  href="https://wa.me/628114220204"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 shadow-sm transition-all hover:bg-slate-100 sm:text-base"
                >
                  <span className="material-symbols-outlined text-[20px] text-emerald-600">
                    chat
                  </span>
                  <span>Hubungi Kami</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
