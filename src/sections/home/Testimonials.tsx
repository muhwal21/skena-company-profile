import { useState } from "react";
import BrandAccent, { type AccentVariant } from "../../components/ui/BrandAccent";
import Highlight from "../../components/ui/Highlight";
import { testimonials, type Testimonial } from "../../data/testimonials";

function TestimonialCard({ item }: { item: Testimonial }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = item.quote.length > 220;

  return (
    <figure className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg sm:p-7">
      <div>
        <div className="mb-5 flex items-center justify-between gap-3">
          <img
            src={item.companyLogo}
            alt={item.company}
            loading="lazy"
            className="h-8 w-[120px] object-contain object-left"
          />
          <span className="rounded-full bg-skena-blue/50 px-3 py-1 text-xs font-semibold text-skena-navy">
            {item.service}
          </span>
        </div>

        <blockquote
          className={`text-[15px] leading-relaxed text-slate-700 ${expanded ? "" : "line-clamp-5"}`}
        >
          “{item.quote}”
        </blockquote>
        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-2 text-sm font-semibold text-skena-navy hover:underline"
          >
            {expanded ? "Tutup" : "Baca selengkapnya"}
          </button>
        )}
      </div>

      <figcaption className="mt-6 flex items-center gap-4 border-t border-slate-100 pt-5">
        <img
          src={item.photo}
          alt={item.name}
          loading="lazy"
          className="h-16 w-16 shrink-0 rounded-2xl bg-white object-cover ring-1 ring-slate-200"
        />
        <div>
          <div className="font-display text-lg font-bold text-slate-900">{item.name}</div>
          <div className="text-sm leading-snug text-slate-500">{item.role}</div>
          <div className="text-sm font-semibold text-slate-700">{item.company}</div>
        </div>
      </figcaption>
    </figure>
  );
}

type Props = {
  // Motif bisa diganti per halaman supaya tidak sama dengan di Home
  accent?: AccentVariant;
  accentSide?: "left" | "right";
};

export default function Testimonials({ accent = "loop", accentSide = "left" }: Props) {
  return (
    <section id="testimoni" className="relative overflow-hidden bg-surface py-20">
      <BrandAccent
        variant={accent}
        className={`absolute top-1 w-20 md:top-2 md:w-48 lg:w-60 ${
          accentSide === "left" ? "left-0" : "right-0 -scale-x-100"
        }`}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Apa kata <Highlight>klien</Highlight> tentang Skena?
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Cerita langsung dari brand yang pernah bekerja sama dengan Skena.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <TestimonialCard key={item.name} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
