import Highlight from "../components/ui/Highlight";
import PageHeader from "../components/ui/PageHeader";
import WhatsAppIcon from "../components/ui/WhatsAppIcon";
import { COMPANY_PROFILE_PDF } from "../data/company";
import { projects } from "../data/portfolio";
import { WHATSAPP_NUMBER, services } from "../data/services";
import Methodology from "../sections/home/Methodology";
import Testimonials from "../sections/home/Testimonials";
import { serviceIllustrations, serviceImages } from "../sections/home/serviceIllustrations";
import Seo from "../components/ui/Seo";

// Contoh karya per layanan, dicocokkan dari data portofolio
const projectServices: Record<string, string[]> = {
  branding: ["Branding & Design", "Brand Identity", "Event Branding"],
  website: ["Website Development"],
  social: ["Social Media Management", "Digital Activation"],
};

export default function Services() {
  return (
    <>
      <Seo
        title="Layanan"
        description="Sembilan layanan Skena: branding, website, social media, KOL, video, dokumentasi, event, digital feature, dan kolaborasi."
      />
      <PageHeader
        breadcrumb="Layanan"
        accent="chevron"
        title={
          <>
            Layanan <Highlight>Skena</Highlight>
          </>
        }
        description="Sembilan layanan kreatif Skena, dari branding sampai penerapan strategi marketing yang lengkap."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {services.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-900"
            >
              {service.title}
            </a>
          ))}
        </div>
      </PageHeader>

      {/* Detail tiap layanan */}
      <div>
        {services.map((service, index) => {
          const examples = projects.filter((p) =>
            (projectServices[service.id] ?? []).includes(p.service),
          );
          const reversed = index % 2 === 1;

          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-28 py-16 lg:py-20 ${reversed ? "bg-surface-subtle" : "bg-white"}`}
            >
              <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
                {serviceImages[service.id] ? (
                  <img
                    src={serviceImages[service.id]}
                    alt={`Ilustrasi ${service.title}`}
                    width={1380}
                    height={740}
                    loading="lazy"
                    className={`aspect-[1380/740] w-full rounded-3xl object-cover ring-1 ring-slate-200/80 ${reversed ? "lg:order-2" : ""}`}
                  />
                ) : (
                  <div
                    className={`rounded-3xl border border-slate-200/80 p-6 sm:p-10 ${reversed ? "bg-white lg:order-2" : "bg-surface-subtle"}`}
                  >
                    {serviceIllustrations[service.id]}
                  </div>
                )}

                <div>
                  <span className="font-display text-sm font-bold text-skena-pink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">{service.desc}</p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-skena-blue/50 px-3 py-1 text-xs font-semibold text-skena-navy"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {examples.length > 0 && (
                    <div className="mt-6">
                      <p className="text-sm font-semibold text-slate-900">Contoh karya</p>
                      <div className="mt-3 grid grid-cols-3 gap-3">
                        {examples.slice(0, 3).map((project) => (
                          <figure key={project.client + project.title}>
                            <img
                              src={project.image}
                              alt={`${project.client} – ${project.title}`}
                              loading="lazy"
                              className="aspect-video w-full rounded-lg object-cover ring-1 ring-slate-200"
                            />
                            <figcaption className="mt-1 line-clamp-1 text-xs text-slate-500">
                              {project.client}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  )}

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(service.waText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 rounded-lg bg-skena-navy px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-skena-navy-dark"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Konsultasi {service.title}
                  </a>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <Methodology />
      <Testimonials />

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
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-skena-navy transition-colors hover:bg-slate-100"
            >
              <span className="material-symbols-outlined text-[20px]">download</span>
              Unduh Company Profile
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
