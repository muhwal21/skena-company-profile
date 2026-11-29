const brands = [
  "Telkomsel",
  "Gojek",
  "Traveloka",
  "Bank Indonesia",
  "Bank Sulselbar",
  "Bank BTN",
  "Bank BSI",
  "Kemenkes RI",
  "XL Axiata",
  "Bosch",
  "Pupuk Indonesia",
  "Astra Motor",
  "PSM Makassar",
  "Narasi",
];

export default function TrustedBrands() {
  return (
    <section className="border-b border-surface-border bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-center text-xs font-bold tracking-widest text-slate-400 uppercase">
          Dipercaya 50+ brand, korporasi nasional, BUMN, dan instansi pemerintahan
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {brands.map((brand) => (
            <div
              key={brand}
              className="rounded-xl border border-slate-200/80 bg-slate-50 px-5 py-2.5 font-display text-sm font-bold text-slate-700 transition-colors hover:border-primary hover:text-primary"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
