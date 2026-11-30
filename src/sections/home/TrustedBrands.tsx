import Highlight from "../../components/ui/Highlight";

type Client = { name: string; logo: string };

// Logo resmi (SVG/PNG) — 2 baris yang bergerak berlawanan arah, ala Purwadhika
const rowOne: Client[] = [
  { name: "Telkomsel", logo: "telkomsel.svg" },
  { name: "Gojek", logo: "gojek.svg" },
  { name: "GoPay", logo: "gopay.svg" },
  { name: "Traveloka", logo: "traveloka.webp" },
  { name: "Telkom Indonesia", logo: "telkom-indonesia.svg" },
  { name: "XL Axiata", logo: "xl-axiata.svg" },
  { name: "Kementerian Kesehatan RI", logo: "kemenkes.svg" },
  { name: "Narasi", logo: "narasi.svg" },
  { name: "Bebek Tepi Sawah", logo: "bebek-tepi-sawah.webp" },
];

const rowTwo: Client[] = [
  { name: "Bank BTN", logo: "bank-btn.svg" },
  { name: "Bank Syariah Indonesia", logo: "bank-bsi.svg" },
  { name: "Bank Sulselbar", logo: "bank-sulselbar.webp" },
  { name: "BPJS Ketenagakerjaan", logo: "bpjs-ketenagakerjaan.svg" },
  { name: "Pupuk Indonesia", logo: "pupuk-indonesia.webp" },
  { name: "Pertamina Gas Negara", logo: "pgn.svg" },
  { name: "Bosch", logo: "bosch.svg" },
  { name: "Honda", logo: "honda.svg" },
];

function LogoRow({ clients, direction }: { clients: Client[]; direction: "left" | "right" }) {
  // Daftar digandakan supaya animasinya menyambung tanpa jeda
  const items = [...clients, ...clients];
  return (
    <div className="flex overflow-hidden">
      <div
        className={`flex w-max items-center gap-14 pr-14 md:gap-20 md:pr-20 ${
          direction === "left" ? "logo-track-left" : "logo-track-right"
        }`}
      >
        {items.map((client, i) => (
          <img
            key={`${client.logo}-${i}`}
            src={`/images/clients/${client.logo}`}
            alt={i < clients.length ? client.name : ""}
            aria-hidden={i >= clients.length}
            loading="lazy"
            className="h-9 w-auto max-w-[150px] shrink-0 object-contain md:h-11 md:max-w-[180px]"
          />
        ))}
      </div>
    </div>
  );
}

export default function TrustedBrands() {
  return (
    <section className="overflow-hidden bg-surface-subtle py-16">
      <div className="mx-auto mb-10 max-w-3xl px-4 text-center">
        <h2 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Dipercaya <Highlight>50+ brand</Highlight> dan instansi
        </h2>
        <p className="mt-2 text-base text-slate-600">
          Dari korporasi nasional, BUMN, hingga instansi pemerintahan.
        </p>
      </div>

      <div className="logo-marquee space-y-10 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <LogoRow clients={rowOne} direction="left" />
        <LogoRow clients={rowTwo} direction="right" />
      </div>
    </section>
  );
}
