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
  { label: "Portofolio", to: "/portfolio" },
  { label: "Blog", to: "/blog" },
];

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `py-2 transition-colors hover:text-primary ${isActive ? "text-skena-navy" : ""}`;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-surface-border bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex shrink-0 items-center"
          onClick={closeMobile}
          aria-label="SKENA Digital Creative Agency"
        >
          <SkenaLogo className="h-9 text-[26px]" />
        </Link>

        <div className="flex items-center gap-7">
          {/* Menu desktop */}
          <nav className="hidden items-center gap-7 text-[15px] font-semibold text-slate-700 xl:flex">
            <div className="group relative flex items-center gap-1 py-2 transition-colors hover:text-primary">
              <NavLink
                to="/services"
                className={({ isActive }) => (isActive ? "text-skena-navy" : "")}
              >
                Layanan &amp; Solusi
              </NavLink>
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[18px] transition-transform group-hover:rotate-180"
              >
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
              to="/login"
              className="hidden items-center justify-center rounded-full border border-slate-900 bg-white px-5 py-2.5 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-900 hover:text-white md:inline-flex"
            >
              Masuk
            </Link>
            <Link
              to="/#konsultasi"
              className="hidden items-center justify-center gap-2 rounded-full bg-skena-pink px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#c9304f] sm:inline-flex"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                chat
              </span>
              <span>Mulai Konsultasi</span>
            </Link>
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
              className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 xl:hidden"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-2xl">
                {mobileOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      {mobileOpen && (
        <nav className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-surface-border bg-white px-4 pb-6 sm:px-6 xl:hidden">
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
          <Link
            to="/login"
            onClick={closeMobile}
            className="mt-4 flex items-center justify-center rounded-full border border-slate-900 px-4 py-2.5 text-sm font-bold text-slate-900 md:hidden"
          >
            Masuk
          </Link>
          <Link
            to="/#konsultasi"
            onClick={closeMobile}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-skena-pink px-4 py-2.5 text-sm font-bold text-white sm:hidden"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
              chat
            </span>
            Mulai Konsultasi
          </Link>
        </nav>
      )}
    </header>
  );
}
