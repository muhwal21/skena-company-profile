import { Link } from "react-router";
import BrandAccent from "../components/ui/BrandAccent";
import Highlight from "../components/ui/Highlight";
import PageHeader from "../components/ui/PageHeader";
import {
  divisions,
  hashtags,
  history,
  milestones,
  mission,
  teamLeads,
  values,
  vision,
} from "../data/about";
import StatsBar from "../sections/home/StatsBar";
import Seo from "../components/ui/Seo";

export default function About() {
  return (
    <>
      <Seo
        title="Tentang Kami"
        description="Kenali Skena: digital creative agency yang berdiri di Jakarta pada 2020, visi misi, nilai, team leads, dan tim di Jakarta dan Makassar."
      />
      <PageHeader
        breadcrumb="Tentang Kami"
        image="/images/hero/founder-skena.webp"
        title={
          <>
            Tentang <span className="text-skena-yellow">Skena</span>
          </>
        }
        description="Digital creative agency yang lahir di Jakarta pada 2020 dan kini berkarya dari Jakarta dan Makassar."
      />

      {/* Cerita */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[7fr_5fr] lg:gap-16 lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Berawal dari <Highlight>satu meja</Highlight>
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {history.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <blockquote className="mt-8 border-l-4 border-skena-pink pl-5 font-display text-lg font-bold text-slate-900">
              “{history.belief}”
            </blockquote>
          </div>
          <img
            src="/images/hero/tim-skena.webp"
            alt="Tim Skena di perayaan ulang tahun ke-6"
            width={1081}
            height={1351}
            loading="lazy"
            className="aspect-4/5 w-full rounded-3xl object-cover shadow-xl lg:max-w-md lg:justify-self-end"
          />
        </div>
      </section>

      <StatsBar />

      {/* Visi & misi */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              <Highlight>Visi</Highlight> &amp; misi
            </h2>
            <p className="mt-2 text-base font-semibold text-skena-pink">{hashtags.join("  ")}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl bg-skena-navy p-8 text-white sm:p-10">
              <BrandAccent
                variant="spiral"
                onDark
                className="pointer-events-none absolute -right-6 -bottom-6 w-40 opacity-80"
              />
              <h3 className="font-display text-2xl font-bold text-skena-yellow">Visi</h3>
              <p className="relative mt-4 pr-24 text-lg leading-relaxed sm:pr-32">{vision}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-skena-blue/25 p-8 sm:p-10">
              <h3 className="font-display text-2xl font-bold text-skena-pink">Misi</h3>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">{mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Nilai / budaya kerja */}
      <section className="bg-surface-subtle py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Nilai yang kami <Highlight>pegang</Highlight>
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Cara kami bekerja, baik di dalam tim maupun bersama klien.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className={`material-symbols-outlined text-[36px] ${value.color}`}
                >
                  {value.icon}
                </span>
                <h3 className="mt-3 font-display text-lg leading-snug font-bold text-slate-900">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perjalanan */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Perjalanan <Highlight>Skena</Highlight>
          </h2>
          <ol className="relative border-l-2 border-slate-200 pl-8">
            {milestones.map((item) => (
              <li key={item.year} className="relative pb-10 last:pb-0">
                <span className="absolute top-1 -left-[41px] h-4 w-4 rounded-full border-4 border-white bg-skena-pink ring-2 ring-skena-pink" />
                <div className="font-display text-2xl font-extrabold text-skena-navy">
                  {item.year}
                </div>
                <p className="mt-1 text-base leading-relaxed text-slate-600">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team leads */}
      <section className="bg-skena-blue/25 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              <Highlight>Team leads</Highlight> Skena
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Empat orang yang memimpin arah dan jalannya Skena.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamLeads.map((lead) => (
              <figure
                key={lead.name}
                className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm"
              >
                <img
                  src={lead.photo}
                  alt={lead.name}
                  width={523}
                  height={636}
                  loading="lazy"
                  className="aspect-523/636 w-full bg-[#f5f6f8] object-cover"
                />
                <figcaption className="p-5 text-center">
                  <div className="font-display text-lg font-bold text-slate-900">{lead.name}</div>
                  <div className="text-sm font-semibold text-skena-pink">{lead.role}</div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{lead.bio}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Divisi */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Orang-orang di <Highlight>balik Skena</Highlight>
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Tiga divisi yang bekerja bareng di setiap proyek.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {divisions.map((division) => (
              <figure key={division.name} className="group">
                <div className="overflow-hidden rounded-3xl shadow-sm">
                  <img
                    src={division.photo}
                    alt={`Tim ${division.name} Skena`}
                    width={1081}
                    height={1351}
                    loading="lazy"
                    className="aspect-4/5 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-4">
                  <div className="font-display text-lg font-bold text-slate-900">
                    {division.name}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{division.desc}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap justify-center gap-4">
            <Link
              to="/teams"
              className="inline-flex items-center gap-2 rounded-full bg-skena-navy px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-skena-navy-dark"
            >
              Kenal tim kami
              <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-slate-900 bg-white px-6 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-900 hover:text-white"
            >
              Lihat layanan
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
