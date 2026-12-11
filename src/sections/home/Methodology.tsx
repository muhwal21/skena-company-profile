import BrandAccent, { type AccentVariant } from "../../components/ui/BrandAccent";
import Highlight from "../../components/ui/Highlight";

const steps = [
  {
    number: "01",
    numberColor: "text-secondary-dark",
    title: "1. Discover",
    desc: "Riset mendalam mengenai identitas brand, kebutuhan pasar, target audiens, dan audit kompetitif awal.",
  },
  {
    number: "02",
    numberColor: "text-slate-900",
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
    numberColor: "text-secondary-dark",
    title: "4. Launch",
    desc: "Penyerahan source code lengkap, file master desain, serta pendampingan aktivasi campaign secara resmi.",
  },
];

type Props = {
  // Motif bisa diganti per halaman supaya tidak sama dengan di Home
  accent?: AccentVariant;
  accentSide?: "left" | "right";
};

export default function Methodology({ accent = "swoosh", accentSide = "left" }: Props) {
  return (
    <section
      id="metodologi"
      className="relative overflow-hidden border-y border-surface-border bg-white py-20"
    >
      <BrandAccent
        variant={accent}
        className={`absolute top-1 w-20 md:top-10 md:w-44 lg:w-56 ${
          accentSide === "left" ? "left-0" : "right-0 -scale-x-100"
        }`}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            <Highlight>Cara kerja</Highlight> Skena
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Empat tahap yang kami jalani di setiap proyek.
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
              <div className="mb-1 font-display text-lg leading-snug font-bold text-slate-900">
                {step.title}
              </div>
              <p className="text-sm leading-relaxed text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
