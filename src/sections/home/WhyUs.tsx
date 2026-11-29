import SectionBadge from "../../components/ui/SectionBadge";
import Highlight from "../../components/ui/Highlight";
import BrandAccent from "../../components/ui/BrandAccent";

const reasons = [
  {
    icon: "handshake",
    iconStyle: "bg-primary/10 text-primary",
    title: "Kemitraan Terbukti di Industri",
    desc: "Dipercaya brand nasional, BUMN, hingga instansi pemerintahan di berbagai sektor bisnis.",
    image: "/images/team-office.jpg",
    label: "Strategic Partners Reel",
  },
  {
    icon: "military_tech",
    iconStyle: "bg-primary/10 text-primary",
    title: "Tim Profesional Berpengalaman",
    desc: "Marketer, desainer, dan spesialis berpengalaman yang membantu mencapai target brand Anda.",
    image: "/images/company-profile.jpg",
    label: "Company Profile Video",
  },
  {
    icon: "business_center",
    iconStyle: "bg-secondary/20 text-secondary-dark",
    title: "Solusi Kreatif All-in-One",
    desc: "Solusi menyeluruh dari branding hingga implementasi strategi pemasaran yang lengkap.",
    image: "/images/brainstorm.jpg",
    label: "Bersama Skena Network",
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
          <SectionBadge>Keunggulan Ekosistem</SectionBadge>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            <Highlight>Mengapa</Highlight> brand memilih bertumbuh bersama Skena?
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Kombinasi kekuatan pemikiran strategis, talenta kreatif berdedikasi, serta standar
            implementasi teknologi tingkat lanjut untuk hasil bisnis maksimal.
          </p>
        </div>

        {/* Kartu */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {reasons.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
            >
              <div className="p-6">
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
                <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>

              <div className="p-4 pt-0">
                <div className="group relative aspect-16/10 cursor-pointer overflow-hidden rounded-2xl shadow-inner">
                  <img
                    src={item.image}
                    alt={item.label}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Tombol play */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/80 bg-black/40 text-white shadow-lg backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-primary">
                      <span className="material-symbols-outlined pl-0.5 text-[24px]">
                        play_arrow
                      </span>
                    </div>
                  </div>

                  {/* Label kuning */}
                  <div className="absolute right-3 bottom-3 left-3">
                    <div className="inline-flex items-center gap-1.5 rounded bg-secondary px-2.5 py-1 font-display text-xs font-extrabold text-slate-950 shadow-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-950" />
                      <span>{item.label}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
