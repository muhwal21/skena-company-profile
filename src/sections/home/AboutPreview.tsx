import { Link } from "react-router";
import Highlight from "../../components/ui/Highlight";
import { history, values } from "../../data/about";

// Ringkasan profil perusahaan di Home: latar belakang, tim, dan budaya
export default function AboutPreview() {
  return (
    <section className="bg-surface py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <img
          src="/images/hero/tim-skena.webp"
          alt="Tim Skena berfoto bersama"
          width={1081}
          height={1351}
          loading="lazy"
          className="aspect-4/3 w-full rounded-3xl object-cover object-top shadow-sm"
        />

        <div>
          <p className="text-sm font-semibold tracking-wide text-skena-pink uppercase">
            Tentang Skena
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Dari satu meja menjadi <Highlight>tim kreatif</Highlight> di dua kota
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{history.story[0]}</p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {values.map((value) => (
              <li key={value.title} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className={`material-symbols-outlined mt-0.5 text-[22px] ${value.color}`}
                >
                  {value.icon}
                </span>
                <span className="text-sm font-semibold text-slate-900">{value.title}</span>
              </li>
            ))}
          </ul>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-skena-navy px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-skena-navy-dark"
          >
            Kenali Skena lebih jauh
            <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
              arrow_forward
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
