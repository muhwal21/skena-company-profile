const stats = [
  { value: "8+ Tahun", label: "Pengalaman Industri Kreatif", highlight: true },
  { value: "717+", label: "Completed Projects", highlight: false },
  { value: "433+", label: "Satisfy Clients & Partners", highlight: true },
  { value: "30+", label: "Creative & Agile Team", highlight: false },
  { value: "Makassar + Global", label: "Jangkauan Kemitraan", highlight: true, wide: true },
];

export default function StatsBar() {
  return (
    <section className="w-full bg-surface pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mt-12 flex w-full items-center justify-center border-y border-slate-200 px-4 py-10 sm:px-8 lg:px-10">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-2 items-center gap-6 divide-y divide-slate-200/80 text-center md:grid-cols-5 md:divide-x md:divide-y-0 lg:gap-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center justify-center px-2 pt-3 md:pt-0 lg:px-4 ${
                  stat.wide ? "col-span-2 md:col-span-1" : ""
                }`}
              >
                <div
                  className={`font-display font-extrabold tracking-tight ${
                    stat.highlight ? "text-secondary" : "text-slate-900"
                  } ${
                    stat.wide ? "text-2xl whitespace-nowrap md:text-3xl" : "text-3xl md:text-4xl"
                  }`}
                >
                  {stat.value}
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
