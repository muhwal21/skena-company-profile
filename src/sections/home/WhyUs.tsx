import BrandAccent from "../../components/ui/BrandAccent";
import Highlight from "../../components/ui/Highlight";

// Tiap kartu punya satu warna Skena: navy, pink (merah), kuning
const reasons = [
  {
    icon: "handshake",
    iconStyle: "bg-skena-navy text-white",
    glow: "bg-skena-navy/15",
    title: "Kemitraan Terbukti di Industri",
    desc: "Dipercaya brand nasional, BUMN, hingga instansi pemerintahan di berbagai sektor bisnis.",
    image: "/images/company-profile.jpg",
    caption: "Klien & Mitra",
    captionStyle: "bg-skena-navy text-white",
  },
  {
    icon: "military_tech",
    iconStyle: "bg-skena-pink text-white",
    glow: "bg-skena-pink/15",
    title: "Tim Profesional Berpengalaman",
    desc: "Marketer, desainer, dan spesialis berpengalaman yang membantu mencapai target brand Anda.",
    image: "/images/team-office.jpg",
    caption: "Tim Kreatif",
    captionStyle: "bg-skena-pink text-white",
  },
  {
    icon: "business_center",
    iconStyle: "bg-skena-yellow text-skena-navy",
    glow: "bg-skena-yellow/25",
    title: "Solusi Kreatif All-in-One",
    desc: "Solusi menyeluruh dari branding hingga implementasi strategi pemasaran yang lengkap.",
    image: "/images/brainstorm.jpg",
    caption: "Satu Tim, Semua Layanan",
    captionStyle: "bg-skena-yellow text-skena-navy",
  },
];

export default function WhyUs() {
  return (
    <section
      id="keunggulan"
      className="relative overflow-hidden border-y border-surface-border bg-white py-20"
    >
      <BrandAccent
        variant="ribbon"
        className="absolute top-14 left-0 hidden w-52 md:block lg:w-64"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Judul section */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            <Highlight>Mengapa</Highlight> memilih Skena?
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Tim kreatif yang paham bisnis, dari ide sampai eksekusi.
          </p>
        </div>

        {/* Kartu */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {reasons.map((item) => (
            <div
              key={item.title}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
            >
              {/* Semburat warna lembut di pojok kanan atas */}
              <div
                className={`pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full blur-3xl ${item.glow}`}
              />

              <div className="relative p-6">
                <div className="mb-3 flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconStyle}`}
                  >
                    <span className="material-symbols-outlined text-[24px]">{item.icon}</span>
                  </div>
                  <h3 className="font-display text-lg leading-snug font-bold text-slate-900 sm:text-xl">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>

              {/* Foto menempel ke tepi bawah kartu + pita teks */}
              <div className="relative aspect-16/10 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-4 left-0">
                  <span className="mb-1 block pl-5 text-sm font-semibold text-white/90">Skena</span>
                  {/* Pita menempel dari tepi kiri, ujung kanan bulat penuh */}
                  <span
                    className={`inline-block rounded-r-full py-1.5 pr-5 pl-5 font-display text-xl leading-none font-bold sm:text-2xl ${item.captionStyle}`}
                  >
                    {item.caption}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
