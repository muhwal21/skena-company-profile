import SectionBadge from "../../components/ui/SectionBadge";

const steps = [
  {
    number: "01",
    numberColor: "text-secondary",
    title: "1. Discover",
    desc: "Riset mendalam mengenai identitas brand, kebutuhan pasar, target audiens, dan audit kompetitif awal.",
  },
  {
    number: "02",
    numberColor: "text-primary",
    title: "2. Execute",
    desc: "Eksplorasi visual, pembuatan konsep kreatif, penulisan script, serta implementasi sistem kode modern.",
  },
  {
    number: "03",
    numberColor: "text-accent",
    title: "3. Refining",
    desc: "Iterasi detail berdasarkan masukan klien, uji coba kualitas (QA), serta standarisasi guideline aset.",
  },
  {
    number: "04",
    numberColor: "text-secondary",
    title: "4. Launch",
    desc: "Penyerahan source code lengkap, file master desain, serta pendampingan aktivasi campaign secara resmi.",
  },
];

export default function Methodology() {
  return (
    <section id="metodologi" className="border-y border-surface-border bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <SectionBadge>Metodologi Kerja</SectionBadge>
          <h3 className="mt-2 font-display text-2xl font-extrabold text-primary sm:text-3xl">
            4 Tahap Eksekusi Proyek Skena
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Standar sprint terstruktur dari tahap inisiasi awal hingga peluncuran aset berstandar
            tinggi.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-slate-200/80 bg-slate-50 p-6 transition-all hover:border-primary"
            >
              <div className={`mb-2 font-display text-3xl font-extrabold ${step.numberColor}`}>
                {step.number}
              </div>
              <div className="mb-1 font-display text-base font-bold tracking-wider text-primary uppercase">
                {step.title}
              </div>
              <p className="text-xs leading-relaxed text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
