import BrandAccent from "../../components/ui/BrandAccent";
import Highlight from "../../components/ui/Highlight";
import { useVideoModal } from "../../store/videoModal";

// Tiap kartu punya satu warna Skena: navy, pink (merah), kuning, biru muda
const reasons: {
  logo: string | null;
  brand: string;
  topBorder: string;
  glow: string;
  title: string;
  desc: string;
  poster: string;
  video: string;
  caption: string;
}[] = [
  {
    logo: "/images/clients/bebek-tepi-sawah.webp",
    brand: "Bebek Tepi Sawah",
    topBorder: "border-t-skena-navy",
    glow: "bg-skena-navy/15",
    title: "Kemitraan Jangka Panjang",
    desc: "4 tahun berjalan bersama Bebek Tepi Sawah, dibangun lewat strategi, ide, dan kepercayaan di setiap komunikasi.",
    poster: "/images/videos/bebek-tepi-sawah.webp",
    video: "/videos/bebek-tepi-sawah.mp4",
    caption: "Bebek Tepi Sawah",
  },
  {
    logo: "/images/clients/telkom-indonesia.svg",
    brand: "Telkom Indonesia",
    topBorder: "border-t-skena-pink",
    glow: "bg-skena-pink/15",
    title: "Tim yang Turun ke Lapangan",
    desc: "Menyusuri Desa Bojo, Barru, untuk mendokumentasikan penanaman mangrove dalam program CSR Telkom Regional V.",
    poster: "/images/videos/telkom-regional-v.webp",
    video: "/videos/telkom-regional-v.mp4",
    caption: "Telkom Regional V",
  },
  {
    logo: "/images/clients/gojek.svg",
    brand: "Gojek",
    topBorder: "border-t-skena-yellow",
    glow: "bg-skena-yellow/25",
    title: "Event dari Konsep sampai Panggung",
    desc: "Dipercaya Gojek merancang alur Press Conference Festival Ada Jalan 2025 agar narasi inovasinya tersampaikan tepat sasaran.",
    poster: "/images/videos/gojek-festival-ada-jalan.webp",
    video: "/videos/gojek-festival-ada-jalan.mp4",
    caption: "Gojek Festival Ada Jalan",
  },
  {
    logo: null,
    brand: "Uang Panai' 2: Maha(r)l",
    topBorder: "border-t-skena-blue",
    glow: "bg-skena-blue/50",
    title: "Strategi Promosi Film Layar Lebar",
    desc: "Menangani film marketing dan strategi media sosial Uang Panai' 2: Maha(r)l untuk mengajak penonton datang ke bioskop.",
    poster: "/images/videos/uang-panai-2.webp",
    video: "/videos/uang-panai-2.mp4",
    caption: "Uang Panai' 2: Maha(r)l",
  },
];

export default function WhyUs() {
  const openVideo = useVideoModal((state) => state.open);

  return (
    <section
      id="keunggulan"
      className="relative overflow-hidden border-y border-surface-border bg-white py-20"
    >
      <BrandAccent
        variant="ribbon"
        className="absolute top-2 -left-5 w-20 md:top-14 md:left-0 md:w-52 lg:w-64"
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
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {reasons.map((item) => (
            <div
              key={item.title}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-t-4 border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:shadow-xl ${item.topBorder}`}
            >
              {/* Semburat warna lembut di pojok kanan atas */}
              <div
                className={`pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full blur-3xl ${item.glow}`}
              />

              <div className="relative p-5">
                {/* Logo klien */}
                <div className="mb-3 flex h-11 items-center">
                  {item.logo ? (
                    <img src={item.logo} alt={item.brand} className="h-11 w-auto" />
                  ) : (
                    <span className="font-display text-base font-bold text-slate-700">
                      {item.brand}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-lg leading-snug font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>

              {/* Cover video (dari frame judul Reels Skena) menempel ke tepi bawah kartu */}
              <button
                type="button"
                onClick={() => openVideo(item.video, `Skena × ${item.caption}`)}
                className="relative block aspect-4/3 w-full cursor-pointer overflow-hidden text-left"
              >
                <img
                  src={item.poster}
                  alt={`Putar video Skena × ${item.caption}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
                {/* Tombol play */}
                <span className="absolute right-4 bottom-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/90 bg-black/40 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-skena-navy">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined pl-0.5 text-[26px]"
                    >
                      play_arrow
                    </span>
                  </span>
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
