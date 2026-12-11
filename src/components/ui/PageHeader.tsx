import type { ReactNode } from "react";
import { Link } from "react-router";
import BrandAccent, { type AccentVariant } from "./BrandAccent";

type PageHeaderProps = {
  title: ReactNode;
  description: string;
  breadcrumb: string;
  accent?: AccentVariant;
  // Foto di sisi kanan (gaya Purwadhika). Kalau kosong, motif Skena yang tampil.
  image?: string;
  imagePosition?: string;
  // Beberapa foto yang bergeser pelan di sisi kanan (seperti hero di Home)
  gallery?: string[];
  children?: ReactNode;
};

// Header halaman gelap gaya Purwadhika, dipakai di semua halaman selain Home.
// Kata yang ingin ditonjolkan di judul dibungkus <span className="text-skena-yellow">.
export default function PageHeader({
  title,
  description,
  breadcrumb,
  accent = "stack",
  image,
  imagePosition = "center",
  gallery,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-skena-navy text-white">
      {gallery && gallery.length > 0 ? (
        <>
          <div className="absolute inset-y-0 right-0 left-0 overflow-hidden md:left-[38%]">
            <div className="hero-track flex h-full w-max gap-2">
              {[...gallery, ...gallery].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  aria-hidden="true"
                  width={720}
                  height={900}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  className="aspect-4/5 h-full w-auto object-cover"
                />
              ))}
            </div>
          </div>
          <div className="absolute inset-0 bg-skena-navy/80 md:bg-transparent md:bg-linear-to-r md:from-skena-navy md:from-38% md:via-skena-navy/80 md:via-52% md:to-transparent md:to-85%" />
        </>
      ) : image ? (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            style={{ objectPosition: imagePosition }}
            className="absolute inset-y-0 right-0 h-full w-full object-cover md:w-[62%]"
          />
          <div className="absolute inset-0 bg-skena-navy/80 md:bg-transparent md:bg-linear-to-r md:from-skena-navy md:from-38% md:via-skena-navy/80 md:via-52% md:to-transparent md:to-85%" />
        </>
      ) : (
        <>
          {/* Tanpa foto: gradasi biru di kiri (area teks) memudar ke putih di kanan */}
          <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,#2b2e71_0%,#2b2e71_38%,#34388a_46%,#4f53a3_55%,#7a7ebd_65%,#aeb1d7_76%,#dcdef0_88%,#ffffff_100%)] md:block" />
          <BrandAccent
            variant={accent}
            className="absolute top-1/2 right-0 hidden w-60 -translate-y-1/2 -scale-x-100 md:block lg:w-80 xl:w-96"
          />
          {/* Versi HP: motif kecil di pojok kanan atas, versi terang karena latarnya biru penuh */}
          <BrandAccent
            variant={accent}
            onDark
            className="absolute -top-2 -right-6 w-32 -scale-x-100 opacity-80 md:hidden"
          />
        </>
      )}

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-white/60">
          <Link to="/" className="hover:text-white">
            Beranda
          </Link>
          <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
            chevron_right
          </span>
          <span className="font-semibold text-white">{breadcrumb}</span>
        </nav>
        <h1 className="mt-5 max-w-2xl font-display text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
          {description}
        </p>
        {children}
      </div>
    </section>
  );
}
