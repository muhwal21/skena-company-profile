// gambar blog dari backendless
const FILES_URL = `${import.meta.env.VITE_BACKENDLESS_URL}/api/files/blog-covers`;

// gambar default per kategori
const covers: Record<string, string> = {
  Branding: "branding",
  "Digital Marketing": "digital-marketing",
  Konten: "konten",
  "Iklan Digital": "iklan-digital",
  "Media Sosial": "media-sosial",
  UMKM: "umkm",
};

export default function BlogIllustration({
  category,
  cover,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
}: {
  category: string;
  cover?: string;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const src = cover ?? `${FILES_URL}/kategori/${covers[category] ?? "umkm"}.webp`;
  // versi kecil buat hp
  const hasSmall = src.includes("/blog-covers/") && src.endsWith(".webp");
  const srcSet = hasSmall ? `${src.replace(/\.webp$/, "-800.webp")} 800w, ${src} 1376w` : undefined;

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt ?? `Ilustrasi ${category}`}
      width={1376}
      height={768}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={`object-cover ${className}`}
    />
  );
}
