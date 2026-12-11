import { useState } from "react";
import { Link } from "react-router";
import Highlight from "../components/ui/Highlight";
import PageHeader from "../components/ui/PageHeader";
import Seo from "../components/ui/Seo";
import WhatsAppIcon from "../components/ui/WhatsAppIcon";
import { COMPANY_PROFILE_PDF } from "../data/company";
import { projects } from "../data/portfolio";
import {
  WHATSAPP_NUMBER,
  serviceCategories,
  services,
  type ServiceCategory,
} from "../data/services";
import { showcase } from "../data/showcase";
import Testimonials from "../sections/home/Testimonials";
import { testimonials } from "../data/testimonials";
import TrustedBrands from "../sections/home/TrustedBrands";

const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Layanan yang disorot, dengan contoh karya asli dari portofolio
const featured = [
  {
    id: "branding",
    image: "/images/showcase/bank-sulselbar-branding.webp",
    client: "Bank Sulselbar",
  },
  { id: "social", image: "/images/showcase/bosch.webp", client: "Bosch Home Appliance" },
  { id: "website", image: "/images/showcase/bank-btn.webp", client: "Bank BTN" },
];

const plans = [
  {
    title: "Satu Layanan",
    desc: "Solusi yang disusun khusus sesuai kebutuhan bisnis masing-masing klien.",
    points: ["Pilih layanan yang paling dibutuhkan", "Cocok untuk proyek dengan tujuan spesifik"],
    wa: "Halo Skena, saya ingin konsultasi untuk satu layanan.",
    highlight: false,
  },
  {
    title: "All in One Solution",
    desc: "Solusi menyeluruh dan efektif, dari branding sampai penerapan strategi marketing yang lengkap.",
    points: ["Beberapa layanan ditangani satu tim", "Cocok untuk brand baru atau rebranding"],
    wa: "Halo Skena, saya ingin konsultasi untuk All in One Solution.",
    highlight: true,
  },
];

const workCount = (title: string) => showcase.filter((item) => item.service === title).length;

function ArrowButton({ dir, onClick }: { dir: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "left" ? "Sebelumnya" : "Berikutnya"}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition-colors hover:bg-skena-navy"
    >
      <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
        {dir === "left" ? "chevron_left" : "chevron_right"}
      </span>
    </button>
  );
}

export default function Services() {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [caseIndex, setCaseIndex] = useState(0);
  const [category, setCategory] = useState<ServiceCategory | "all">("all");

  const spotlight = featured[featuredIndex];
  const spotlightService = services.find((s) => s.id === spotlight.id)!;
  const study = projects[caseIndex];
  const listed = category === "all" ? services : services.filter((s) => s.category === category);

  const step = (current: number, length: number, delta: number) =>
    (current + delta + length) % length;

  return (
    <>
      <Seo
        title="Layanan"
        description="Sembilan layanan Skena: branding, website, social media, KOL, video, dokumentasi, event, digital feature, dan kolaborasi."
      />
      <PageHeader
        breadcrumb="Layanan"
        image="/images/hero/tim-skena.webp"
        imagePosition="50% 62%"
        title={
          <>
            Solusi kreatif <span className="text-skena-yellow">menyeluruh</span> untuk brand yang
            ingin <span className="text-skena-blue">tumbuh</span>
          </>
        }
        description="Sembilan layanan kreatif Skena, dari branding sampai penerapan strategi marketing yang lengkap."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={waLink("Halo Skena, saya ingin konsultasi tentang layanan Skena.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Mulai Konsultasi
          </a>
          <a
            href="#layanan-lainnya"
            className="inline-flex items-center gap-2 rounded-full border border-white px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-slate-900"
          >
            Lihat semua layanan
          </a>
        </div>
      </PageHeader>

      <TrustedBrands />

      {/* Layanan paling diminati */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Layanan paling <Highlight>diminati</Highlight>
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Layanan yang paling sering dipercayakan brand kepada Skena.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <ArrowButton
                dir="left"
                onClick={() => setFeaturedIndex((i) => step(i, featured.length, -1))}
              />
            </div>
            <div
              key={spotlight.id}
              className="animate-fade-in grid flex-1 overflow-hidden rounded-3xl bg-skena-blue/25 ring-1 ring-skena-blue md:grid-cols-2"
            >
              <img
                src={spotlight.image}
                alt={`Karya ${spotlightService.title} untuk ${spotlight.client}`}
                width={1280}
                height={720}
                loading="lazy"
                className="h-full min-h-56 w-full object-cover"
              />
              <div className="p-7 sm:p-10">
                <span className="rounded-full border border-skena-navy/30 bg-white px-3 py-1 text-xs font-bold tracking-wider text-skena-navy uppercase">
                  {spotlightService.title}
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {spotlightService.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {spotlightService.desc}
                </p>
                <ul className="mt-5 space-y-2">
                  {spotlightService.tags.map((tag) => (
                    <li
                      key={tag}
                      className="flex items-center gap-2 text-sm font-semibold text-slate-700"
                    >
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined text-[20px] text-skena-pink"
                      >
                        check
                      </span>
                      {tag}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-slate-600">Contoh karya: {spotlight.client}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to={`/portfolio?layanan=${encodeURIComponent(spotlightService.title)}`}
                    className="rounded-full bg-skena-navy px-5 py-3 text-sm font-bold text-white hover:bg-skena-navy-dark"
                  >
                    Lihat contoh karya
                  </Link>
                  <a
                    href={waLink(spotlightService.waText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-slate-900 bg-white px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:border-whatsapp hover:bg-whatsapp hover:text-white"
                  >
                    Hubungi kami
                  </a>
                </div>
              </div>
            </div>
            <div className="hidden sm:block">
              <ArrowButton
                dir="right"
                onClick={() => setFeaturedIndex((i) => step(i, featured.length, 1))}
              />
            </div>
          </div>
          <div className="mt-6 flex justify-center gap-2">
            {featured.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Tampilkan layanan ${i + 1}`}
                onClick={() => setFeaturedIndex(i)}
                className="flex h-6 items-center px-1"
              >
                <span
                  className={`h-2 rounded-full transition-all ${i === featuredIndex ? "w-8 bg-skena-navy" : "w-2 bg-slate-300"}`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Semua layanan dengan filter kategori */}
      <section id="layanan-lainnya" className="scroll-mt-24 bg-surface-subtle py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Temukan <Highlight>layanan lainnya</Highlight>
          </h2>
          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
                <label className="block lg:hidden">
                  <span className="text-xs text-slate-500">Kategori</span>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ServiceCategory | "all")}
                    className="mt-1 w-full bg-transparent text-sm font-bold text-skena-navy outline-none"
                  >
                    <option value="all">Semua layanan</option>
                    {serviceCategories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </label>
                <fieldset className="hidden lg:block">
                  <legend className="mb-3 font-display text-base font-bold text-slate-900">
                    Kategori
                  </legend>
                  {[{ label: "Semua layanan", value: "all" as const }, ...serviceCategories].map(
                    (cat) => (
                      <label
                        key={cat.value}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-slate-50 ${
                          category === cat.value ? "font-bold text-skena-navy" : "text-slate-700"
                        }`}
                      >
                        <input
                          type="radio"
                          name="kategori"
                          checked={category === cat.value}
                          onChange={() => setCategory(cat.value)}
                          className="h-4 w-4 accent-skena-navy"
                        />
                        {cat.label}
                      </label>
                    ),
                  )}
                </fieldset>
              </div>
            </aside>

            <div className="space-y-5">
              {listed.map((service) => {
                const count = workCount(service.title);
                const cat = serviceCategories.find((c) => c.value === service.category)?.label;
                const review = testimonials.find((t) => t.service === service.title);
                return (
                  <article
                    key={service.id}
                    id={service.id}
                    className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-7"
                  >
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-skena-blue/50 px-3 py-1 text-xs font-semibold text-skena-navy">
                        {cat}
                      </span>
                      {count > 0 && (
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                          {count} karya
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.desc}</p>
                    <p className="mt-3 text-sm text-slate-500">{service.tags.join(" · ")}</p>
                    <p className="mt-3 text-sm text-slate-700">
                      <span className="font-semibold text-slate-900">Harga:</span> menyesuaikan
                      kebutuhan dan skala proyek. Konsultasi gratis via WhatsApp.
                    </p>
                    {review && (
                      <figure className="mt-4 rounded-xl border-l-4 border-skena-pink bg-surface p-4">
                        <blockquote className="line-clamp-3 text-sm leading-relaxed text-slate-700 italic">
                          “{review.quote}”
                        </blockquote>
                        <figcaption className="mt-2 text-xs text-slate-500">
                          <span className="font-semibold text-slate-900">{review.name}</span>,{" "}
                          {review.role} · {review.company}
                        </figcaption>
                      </figure>
                    )}
                    <div className="mt-5 flex flex-wrap gap-3">
                      {count > 0 && (
                        <Link
                          to={`/portfolio?layanan=${encodeURIComponent(service.title)}`}
                          className="rounded-full bg-skena-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-skena-navy-dark"
                        >
                          Lihat karya
                        </Link>
                      )}
                      <a
                        href={waLink(service.waText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-slate-900 px-5 py-2.5 text-sm font-bold text-slate-900 transition-colors hover:border-whatsapp hover:bg-whatsapp hover:text-white"
                      >
                        Hubungi kami
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Pilihan kerja sama */}
      <section className="bg-ink py-20 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              Pilihan <span className="text-skena-yellow">kerja sama</span>
            </h2>
            <p className="mt-2 text-base text-white/70">Sesuaikan dengan kebutuhan brand kamu.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {plans.map((plan) => (
              <div
                key={plan.title}
                className={`flex flex-col rounded-3xl border p-8 text-center ${
                  plan.highlight
                    ? "border-skena-pink bg-skena-pink/10"
                    : "border-white/15 bg-white/5"
                }`}
              >
                <h3 className="font-display text-2xl font-bold">{plan.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{plan.desc}</p>
                <ul className="mt-6 flex-1 space-y-2 text-left text-sm text-white/85">
                  {plan.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined text-[20px] text-skena-yellow"
                      >
                        check
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(plan.wa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 rounded-full px-5 py-3 text-sm font-bold ${
                    plan.highlight
                      ? "bg-skena-pink text-white transition-colors hover:bg-whatsapp"
                      : "border border-white text-white transition-colors hover:border-whatsapp hover:bg-whatsapp"
                  }`}
                >
                  Hubungi kami
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studi kasus */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Hasil kerja <Highlight>bersama klien</Highlight>
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Beberapa proyek yang sudah Skena kerjakan.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <ArrowButton
                dir="left"
                onClick={() => setCaseIndex((i) => step(i, projects.length, -1))}
              />
            </div>
            <div
              key={study.client + study.title}
              className="animate-fade-in grid flex-1 overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-slate-200 md:grid-cols-[3fr_2fr]"
            >
              <img
                src={study.image}
                alt={`${study.client} – ${study.title}`}
                loading="lazy"
                className="aspect-video h-full w-full object-cover"
              />
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <p className="text-xs font-bold tracking-wider text-skena-pink uppercase">
                  {study.service}
                  {study.year && ` · ${study.year}`}
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
                  {study.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-500">{study.client}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{study.desc}</p>
              </div>
            </div>
            <div className="hidden sm:block">
              <ArrowButton
                dir="right"
                onClick={() => setCaseIndex((i) => step(i, projects.length, 1))}
              />
            </div>
          </div>
          <div className="mt-6 flex justify-center gap-4 sm:hidden">
            <ArrowButton
              dir="left"
              onClick={() => setCaseIndex((i) => step(i, projects.length, -1))}
            />
            <ArrowButton
              dir="right"
              onClick={() => setCaseIndex((i) => step(i, projects.length, 1))}
            />
          </div>
        </div>
      </section>

      <Testimonials accent="cross" accentSide="right" />

      {/* Ajakan unduh company profile */}
      <section className="bg-skena-blue/25 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-skena-navy p-8 text-white sm:p-10 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                Butuh gambaran lengkap layanan Skena?
              </h2>
              <p className="mt-2 text-white/80">
                Unduh company profile berisi portofolio dari setiap layanan.
              </p>
            </div>
            <a
              href={COMPANY_PROFILE_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-skena-navy transition-colors hover:bg-slate-100"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                download
              </span>
              Unduh Company Profile
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
