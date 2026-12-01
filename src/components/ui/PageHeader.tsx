import type { ReactNode } from "react";
import { Link } from "react-router";
import BrandAccent, { type AccentVariant } from "./BrandAccent";

type PageHeaderProps = {
  title: ReactNode;
  description: string;
  breadcrumb: string;
  accent?: AccentVariant;
  children?: ReactNode;
};

// Judul halaman yang dipakai di semua halaman selain Home
export default function PageHeader({
  title,
  description,
  breadcrumb,
  accent = "stack",
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-skena-blue/60 bg-skena-blue/25 pt-10 pb-14 lg:pt-14 lg:pb-16">
      <BrandAccent
        variant={accent}
        className="absolute top-1/2 right-0 hidden w-60 -translate-y-1/2 -scale-x-100 md:block lg:w-80 xl:w-96"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-slate-500">
          <Link to="/" className="hover:text-slate-900">
            Beranda
          </Link>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <span className="font-semibold text-slate-900">{breadcrumb}</span>
        </nav>
        <h1 className="mt-4 max-w-3xl font-display text-3xl leading-tight font-extrabold text-slate-900 sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">{description}</p>
        {children}
      </div>
    </section>
  );
}
