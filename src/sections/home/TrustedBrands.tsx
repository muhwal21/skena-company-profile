import BrandAccent from "../../components/ui/BrandAccent";

const clients = [
  { name: "Kementerian Kesehatan RI", logo: "kemenkes" },
  { name: "Telkomsel", logo: "telkomsel" },
  { name: "Gojek", logo: "gojek" },
  { name: "GoPay", logo: "gopay" },
  { name: "Traveloka", logo: "traveloka" },
  { name: "XL Axiata", logo: "xl-axiata" },
  { name: "Bank BTN", logo: "bank-btn" },
  { name: "Bank Syariah Indonesia", logo: "bank-bsi" },
  { name: "Bank Sulselbar", logo: "bank-sulselbar" },
  { name: "BPJS Ketenagakerjaan", logo: "bpjs-ketenagakerjaan" },
  { name: "Pupuk Indonesia", logo: "pupuk-indonesia" },
  { name: "PGN", logo: "pgn" },
  { name: "Bosch", logo: "bosch" },
  { name: "Honda", logo: "honda" },
  { name: "Narasi", logo: "narasi" },
  { name: "PSM Makassar", logo: "psm-makassar" },
  { name: "Jakarta Sports Week", logo: "jakarta-sports-week" },
  { name: "Browcyl", logo: "browcyl" },
];

export default function TrustedBrands() {
  return (
    <section className="relative overflow-hidden border-b border-surface-border bg-white py-12">
      <BrandAccent
        variant="arcs"
        className="absolute right-0 bottom-0 hidden w-28 -scale-100 md:block"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-6 text-center text-xs font-bold tracking-widest text-slate-400 uppercase">
          Dipercaya 50+ brand, korporasi nasional, BUMN, dan instansi pemerintahan
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {clients.map((client) => (
            <div
              key={client.logo}
              title={client.name}
              className="flex h-14 w-32 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 px-4 transition-colors hover:border-primary"
            >
              <img
                src={`/images/clients/${client.logo}.png`}
                alt={client.name}
                loading="lazy"
                className="max-h-8 max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
