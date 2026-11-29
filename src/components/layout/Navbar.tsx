import { useState } from "react";
import { Link } from "react-router";

const serviceLinks = [
  {
    title: "Brand Identity & Strategy",
    desc: "Comprehensive brand guidelines & visual",
    dot: "bg-secondary",
  },
  {
    title: "Web & Tech Platform",
    desc: "High-speed Next.js, Headless CMS, UI/UX",
    dot: "bg-accent",
  },
  {
    title: "Social Media Engine & Ads",
    desc: "End-to-end TikTok, Reels, viral production",
    dot: "bg-primary",
  },
];

const navLinks = [
  { label: "Studi Kasus & Portofolio", href: "#case-studies" },
  { label: "Tentang Kami", href: "#keunggulan" },
  { label: "Karier & Tim Kreatif", href: "#testimoni" },
  { label: "Blog & Wawasan", href: "#faq" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="fixed inset-x-0 top-0 z-50 shadow-sm">
      {/* Announcement bar (kosong di desain) */}
      <div className="border-b border-white/10 bg-primary px-4 py-2 text-xs font-medium text-white md:text-sm" />

      <header className="border-b border-surface-border bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo (sementara teks, ganti <img> kalau logo asli sudah ada) */}
          <Link to="/" className="flex shrink-0 items-center gap-2" onClick={closeMobile}>
            <span className="font-display text-2xl font-bold tracking-tight text-primary">
              SKENA<span className="text-accent">.</span>
            </span>
          </Link>

          {/* Menu desktop */}
          <nav className="hidden items-center gap-7 text-[15px] font-semibold text-slate-700 xl:flex">
            <div className="group relative flex cursor-pointer items-center gap-1 py-2 transition-colors hover:text-primary">
              <span>Layanan &amp; Solusi</span>
              <span className="material-symbols-outlined text-[18px] transition-transform group-hover:rotate-180">
                keyboard_arrow_down
              </span>

              {/* Dropdown */}
              <div className="absolute top-full left-0 z-50 hidden w-72 rounded-xl border border-surface-border bg-white p-3 pt-2 text-sm shadow-xl group-hover:block">
                {serviceLinks.map((item) => (
                  <a
                    key={item.title}
                    href="#program-katalog"
                    className="block rounded-lg p-2.5 transition-colors hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-1.5 font-bold text-primary">
                      <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-xs text-text-muted">{item.desc}</div>
                  </a>
                ))}
              </div>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2 transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Tombol kanan */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="hidden items-center justify-center rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700 transition-all hover:border-primary hover:text-primary md:inline-flex"
            >
              Masuk Portal
            </a>
            <a
              href="#konsultasi"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#C2335F]"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              <span>Mulai Konsultasi</span>
            </a>
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
              className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 xl:hidden"
            >
              <span className="material-symbols-outlined text-2xl">
                {mobileOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {mobileOpen && (
          <nav className="border-t border-surface-border bg-white px-4 pb-6 sm:px-6 xl:hidden">
            <p className="pt-4 pb-2 text-xs font-bold tracking-wider text-text-muted uppercase">
              Layanan &amp; Solusi
            </p>
            {serviceLinks.map((item) => (
              <a
                key={item.title}
                href="#program-katalog"
                onClick={closeMobile}
                className="flex items-center gap-2 rounded-lg px-2 py-2.5 text-sm font-semibold text-primary hover:bg-slate-50"
              >
                <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                {item.title}
              </a>
            ))}
            <div className="my-3 border-t border-surface-border" />
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobile}
                className="block rounded-lg px-2 py-2.5 text-[15px] font-semibold text-slate-700 hover:bg-slate-50"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#"
              onClick={closeMobile}
              className="mt-4 flex items-center justify-center rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700 md:hidden"
            >
              Masuk Portal
            </a>
          </nav>
        )}
      </header>
    </div>
  );
}
