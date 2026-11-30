import { useState } from "react";
import { Link, NavLink } from "react-router";
import { serviceCategories, services } from "../../data/services";
import SkenaLogo from "../ui/SkenaLogo";

const categoryDots = [
  "bg-skena-navy",
  "bg-skena-yellow",
  "bg-skena-pink",
  "bg-skena-blue",
  "bg-secondary",
];

// Isi dropdown diambil dari data layanan asli, dikelompokkan per kategori
const serviceLinks = serviceCategories.map((cat, i) => {
  const items = services.filter((s) => s.category === cat.value);
  return {
    label: cat.label,
    desc: items.map((s) => s.title).join(" · "),
    to: `/services#${items[0]?.id ?? ""}`,
    dot: categoryDots[i % categoryDots.length],
  };
});

const navLinks = [
  { label: "Tentang Kami", to: "/about" },
  { label: "Tim Kami", to: "/teams" },
  { label: "Portofolio", to: "/#portfolio-showcase" },
  { label: "Blog", to: "/blog" },
];

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `py-2 transition-colors hover:text-primary ${isActive ? "text-skena-navy" : ""}`;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 pb-6 sm:px-6 lg:px-8">
      {/* Lapisan buram di belakang navbar supaya konten di celah atas tidak terbaca */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-surface/70 [mask-image:linear-gradient(to_bottom,black_70%,transparent)] backdrop-blur-md"
      />

      <header className="pointer-events-auto relative mx-auto max-w-7xl rounded-2xl border border-slate-200/80 bg-white/90 shadow-lg shadow-slate-900/5 backdrop-blur-md">
        <div className="flex h-18 items-center justify-between gap-4 px-4 sm:px-6">
          {/* Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center"
            onClick={closeMobile}
            aria-label="SKENA Digital Creative Agency"
          >
            <SkenaLogo className="h-9 text-[26px]" />
          </Link>

          {/* Menu desktop */}
          <nav className="hidden items-center gap-7 text-[15px] font-semibold text-slate-700 xl:flex">
            <div className="group relative flex items-center gap-1 py-2 transition-colors hover:text-primary">
              <NavLink
                to="/services"
                className={({ isActive }) => (isActive ? "text-skena-navy" : "")}
              >
                Layanan &amp; Solusi
              </NavLink>
              <span className="material-symbols-outlined text-[18px] transition-transform group-hover:rotate-180">
                keyboard_arrow_down
              </span>

              {/* Dropdown */}
              <div className="absolute top-full left-0 z-50 hidden w-72 rounded-xl border border-surface-border bg-white p-3 pt-2 text-sm shadow-xl group-hover:block">
                {serviceLinks.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="block rounded-lg p-2.5 transition-colors hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-1.5 font-bold text-slate-900">
                      <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-xs text-text-muted">{item.desc}</div>
                  </Link>
                ))}
              </div>
            </div>

            {navLinks.map((link) =>
              link.to.includes("#") ? (
                <Link
                  key={link.to}
                  to={link.to}
                  className="py-2 transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ) : (
                <NavLink key={link.to} to={link.to} className={desktopLink}>
                  {link.label}
                </NavLink>
              ),
            )}
          </nav>

          {/* Tombol kanan */}
          <div className="flex items-center gap-3">
            <Link
              to="/#konsultasi"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-skena-pink px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#c9304f]"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              <span>Mulai Konsultasi</span>
            </Link>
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
          <nav className="max-h-[calc(100vh-7rem)] overflow-y-auto rounded-b-2xl border-t border-surface-border px-4 pb-6 sm:px-6 xl:hidden">
            <Link
              to="/services"
              onClick={closeMobile}
              className="block pt-4 pb-2 text-xs font-bold tracking-wider text-text-muted uppercase hover:text-slate-900"
            >
              Layanan &amp; Solusi
            </Link>
            {serviceLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={closeMobile}
                className="flex items-center gap-2 rounded-lg px-2 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                {item.label}
              </Link>
            ))}
            <div className="my-3 border-t border-surface-border" />
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMobile}
                className="block rounded-lg px-2 py-2.5 text-[15px] font-semibold text-slate-700 hover:bg-slate-50"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
    </div>
  );
}
