// Gambar sampul blog (WebP), satu ilustrasi untuk tiap kategori dengan warna Skena
const covers: Record<string, string> = {
  Branding: "branding",
  "Digital Marketing": "digital-marketing",
  Konten: "konten",
  "Iklan Digital": "iklan-digital",
  "Media Sosial": "media-sosial",
  UMKM: "umkm",
};

// Pakai sampul khusus artikel kalau ada, kalau tidak pakai ilustrasi kategori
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
  sizes?: string; // perkiraan lebar gambar di layar, supaya browser memilih ukuran yang pas
  priority?: boolean; // true untuk gambar yang langsung terlihat saat halaman dibuka
}) {
  const src = cover ?? `/images/blog/${covers[category] ?? "umkm"}.webp`;
  // Gambar lokal punya versi kecil (-800.webp); cover upload dari Backendless tidak
  const isLocal = src.startsWith("/images/blog/");
  const srcSet = isLocal ? `${src.replace(".webp", "-800.webp")} 800w, ${src} 1376w` : undefined;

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
