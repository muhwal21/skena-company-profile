const stats = [
  { value: "Sejak 2020", label: "Berkarya di Industri Kreatif", highlight: true },
  { value: "50+", label: "Klien Brand & Instansi", highlight: false },
  { value: "9", label: "Layanan Kreatif Terintegrasi", highlight: true },
  { value: "Jakarta + Makassar", label: "Kantor & Tim Kreatif", highlight: false },
];

export default function StatsBar() {
  return (
    <section className="w-full bg-surface pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mt-12 flex w-full items-center justify-center border-y border-slate-200 px-4 py-10 sm:px-8 lg:px-10">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-2 items-center gap-6 divide-slate-200/80 text-center md:grid-cols-4 md:divide-x lg:gap-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center px-2 pt-3 md:pt-0 lg:px-4"
              >
                <div
                  className={`font-display text-2xl font-extrabold tracking-tight md:text-3xl lg:text-4xl ${
                    stat.highlight ? "text-secondary" : "text-slate-900"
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
