import Highlight from "../../components/ui/Highlight";

// width = lebar logo saat tingginya 32px, supaya ruangnya sudah dipesan sebelum gambar dimuat
type Client = { name: string; logo: string; width: number };

// Logo resmi (SVG/PNG) — 2 baris yang bergerak berlawanan arah, ala Purwadhika
const rowOne: Client[] = [
  { name: "Telkomsel", logo: "telkomsel.svg", width: 187 },
  { name: "Gojek", logo: "gojek.svg", width: 112 },
  { name: "GoPay", logo: "gopay.svg", width: 126 },
  { name: "Traveloka", logo: "traveloka.webp", width: 143 },
  { name: "Telkom Indonesia", logo: "telkom-indonesia.svg", width: 58 },
  { name: "XL Axiata", logo: "xl-axiata.svg", width: 129 },
  { name: "Kementerian Kesehatan RI", logo: "kemenkes.svg", width: 43 },
  { name: "Narasi", logo: "narasi.svg", width: 109 },
  { name: "Bebek Tepi Sawah", logo: "bebek-tepi-sawah.webp", width: 49 },
];

const rowTwo: Client[] = [
  { name: "Bank BTN", logo: "bank-btn.svg", width: 137 },
  { name: "Bank Syariah Indonesia", logo: "bank-bsi.svg", width: 115 },
  { name: "Bank Sulselbar", logo: "bank-sulselbar.webp", width: 59 },
  { name: "BPJS Ketenagakerjaan", logo: "bpjs-ketenagakerjaan.svg", width: 138 },
  { name: "Pupuk Indonesia", logo: "pupuk-indonesia.webp", width: 69 },
  { name: "Pertamina Gas Negara", logo: "pgn.svg", width: 110 },
  { name: "Bosch", logo: "bosch.svg", width: 143 },
  { name: "Honda", logo: "honda.svg", width: 40 },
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
            width={client.width}
            height={32}
            loading="lazy"
            className="h-7 w-auto max-w-[110px] shrink-0 object-contain md:h-8 md:max-w-[130px]"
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
