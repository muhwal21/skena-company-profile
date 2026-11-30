import { COMPANY, COMPANY_PROFILE_PDF, offices, socials } from "../../data/company";
import { services, WHATSAPP_NUMBER } from "../../data/services";
import { useServiceFocus } from "../../store/serviceFocus";
import SkenaLogo from "../ui/SkenaLogo";
import SocialIcon from "../ui/SocialIcon";

const exploreLinks = [
  { label: "Layanan", href: "/#program-katalog" },
  { label: "Cara Kerja", href: "/#metodologi" },
  { label: "Portofolio", href: "/#portfolio-showcase" },
  { label: "Testimoni", href: "/#testimoni" },
  { label: "FAQ", href: "/#faq" },
];

export default function Footer() {
  const focusService = useServiceFocus((s) => s.focus);
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-skena-navy-dark text-white">
      {/* Garis tiga warna Skena di bagian atas */}
      <div className="flex h-1.5">
        <span className="flex-1 bg-skena-pink" />
        <span className="flex-1 bg-skena-yellow" />
        <span className="flex-1 bg-skena-blue" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.6fr] lg:px-8">
        {/* Brand */}
        <div>
          <SkenaLogo className="h-10 text-[28px]" textClassName="text-white" />
          <p className="mt-2 text-sm font-semibold text-white/70">Digital Creative Agency</p>
          <p className="mt-5 font-display text-lg font-bold">{COMPANY.tagline}</p>

          <div className="mt-6 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white hover:text-skena-navy"
              >
                <SocialIcon name={s.name} />
              </a>
            ))}
          </div>
        </div>

        {/* Jelajahi */}
        <div>
          <h3 className="font-display text-sm font-bold tracking-wider text-skena-yellow uppercase">
            Jelajahi
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/80">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={COMPANY_PROFILE_PDF}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                Company Profile (PDF)
              </a>
            </li>
          </ul>
        </div>

        {/* Layanan */}
        <div>
          <h3 className="font-display text-sm font-bold tracking-wider text-skena-yellow uppercase">
            Layanan
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/80">
            {services.map((service) => (
              <li key={service.id}>
                <a
                  href="/#program-katalog"
                  onClick={() => focusService(service.id)}
                  className="transition-colors hover:text-white"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Kantor & kontak */}
        <div>
          <h3 className="font-display text-sm font-bold tracking-wider text-skena-yellow uppercase">
            Kantor
          </h3>
          <div className="mt-5 space-y-5 text-sm">
            {offices.map((office) => (
              <div key={office.city}>
                <div className="font-bold">{office.city}</div>
                <p className="mt-1 leading-relaxed text-white/75">{office.address}</p>
              </div>
            ))}
          </div>

          <ul className="mt-6 space-y-3 border-t border-white/15 pt-6 text-sm text-white/85">
            <li>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-white"
              >
                <span className="material-symbols-outlined text-[20px] text-skena-yellow">
                  call
                </span>
                {COMPANY.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-3 hover:text-white"
              >
                <span className="material-symbols-outlined text-[20px] text-skena-yellow">
                  mail
                </span>
                {COMPANY.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>
            © {year} {COMPANY.legalName}. All rights reserved.
          </span>
          <span>Jakarta · Makassar</span>
        </div>
      </div>
    </footer>
  );
}
