// Semua gambar blog disimpan di Backendless Files (folder blog-covers)
const FILES_URL = `${import.meta.env.VITE_BACKENDLESS_URL}/api/files/blog-covers`;

// Ilustrasi bawaan tiap kategori, dipakai kalau artikel tidak punya cover sendiri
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
  const src = cover ?? `${FILES_URL}/kategori/${covers[category] ?? "umkm"}.webp`;
  // Tiap gambar di blog-covers punya versi kecil "-800.webp" untuk layar HP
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
