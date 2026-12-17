import BrandAccent from "../../components/ui/BrandAccent";
import CountUpLib from "react-countup";

// paket lama (CommonJS), ambil isi default-nya
const CountUp = (CountUpLib as unknown as { default?: typeof CountUpLib }).default ?? CountUpLib;

type Stat = {
  label: string;
  highlight: boolean;
  count?: { end: number; prefix?: string; suffix?: string };
  text?: string;
};

// berdiri 2020
const YEARS_ACTIVE = new Date().getFullYear() - 2020;

const stats: Stat[] = [
  {
    count: { end: YEARS_ACTIVE, suffix: " Tahun" },
    label: "Berkarya Sejak 2020",
    highlight: true,
  },
  { count: { end: 50, suffix: "+" }, label: "Klien Brand & Instansi", highlight: false },
  { count: { end: 9 }, label: "Layanan Kreatif Terintegrasi", highlight: true },
  { text: "Jakarta + Makassar", label: "Kantor & Tim Kreatif", highlight: false },
];

export default function StatsBar() {
  return (
    <section className="relative w-full overflow-hidden bg-surface pb-12">
      <BrandAccent
        variant="dash"
        className="absolute top-1/2 left-0 hidden w-14 -translate-y-1/2 lg:block"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full items-center justify-center border-y border-slate-200 px-4 py-8 sm:px-8 lg:px-10">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-2 items-center gap-6 divide-slate-200/80 text-center md:grid-cols-[1fr_1fr_1fr_1.8fr] md:divide-x lg:gap-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center px-2 pt-3 md:pt-0 lg:px-4"
              >
                <div
                  className={`font-display text-2xl font-extrabold tracking-tight md:text-xl md:whitespace-nowrap lg:text-3xl ${
                    stat.highlight ? "text-secondary-dark" : "text-slate-900"
                  }`}
                >
                  {stat.count ? (
                    <CountUp
                      {...stat.count}
                      duration={1.8}
                      enableScrollSpy
                      scrollSpyOnce
                      className="tabular-nums"
                    />
                  ) : (
                    stat.text
                  )}
                </div>
                <p className="mt-1 text-xs font-medium text-slate-500 md:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
