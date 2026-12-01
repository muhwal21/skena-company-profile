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
}: {
  category: string;
  cover?: string;
  alt?: string;
  className?: string;
}) {
  const file = covers[category] ?? "umkm";
  return (
    <img
      src={cover ?? `/images/blog/${file}.webp`}
      alt={alt ?? `Ilustrasi ${category}`}
      width={1376}
      height={768}
      loading="lazy"
      className={`object-cover ${className}`}
    />
  );
}
