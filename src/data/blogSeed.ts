export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date?: string; // format YYYY-MM-DD
  category: string;
  tags: string[];
  source?: string; // link artikel asli di skena.co.id
};

export const blogCategories = [
  "Branding",
  "Digital Marketing",
  "Konten",
  "Iklan Digital",
  "Media Sosial",
  "UMKM",
];

// Artikel awal diambil dari blog resmi skena.co.id/blog
export const seedPosts: BlogPost[] = [
  {
    slug: "konten-rame-tapi-sepi-pembeli-ini-yang-sering-kelewatan-business-owner",
    title: "Konten Rame Tapi Sepi Pembeli? Ini yang Sering Kelewatan Business Owner",
    excerpt:
      "Engagement tinggi tapi penjualan stagnan? Kenali gap antara konten yang viral dan konten yang benar-benar jual.",
    content:
      "Engagement tinggi tapi penjualan stagnan? Kenali gap antara konten yang viral dan konten yang benar-benar jual.",
    author: "Tim Skena",
    date: "2026-07-25",
    category: "Konten",
    tags: ["konten", "penjualan"],
    source:
      "https://www.skena.co.id/blog/konten-rame-tapi-sepi-pembeli-ini-yang-sering-kelewatan-business-owner",
  },
  {
    slug: "kenapa-iklan-kamu-boncos-padahal-budgetnya-udah-gede",
    title: "Kenapa Iklan Kamu Boncos Padahal Budgetnya Udah Gede?",
    excerpt:
      "Udah keluar budget besar tapi iklan tetap boncos? Ini 5 alasan paling umum kenapa hal ini terjadi dan cara memperbaikinya.",
    content: `Udah keluar budget besar tapi iklan tetap boncos? Ini 5 alasan paling umum kenapa hal ini terjadi dan cara memperbaikinya.

## Yang dibahas

- Targeting yang terlalu luas (atau terlalu asal)
- Nggak ada tracking yang jelas
- Kreatif iklan nggak sesuai audiens
- Landing page yang nggak convert
- Nggak ada testing dan optimasi berkelanjutan

**Budget besar itu bukan jaminan, strategi yang jaminan.**`,
    author: "Nadjwa Amalia Jufri",
    category: "Iklan Digital",
    tags: ["iklan", "ads", "optimasi"],
    source: "https://www.skena.co.id/blog/kenapa-iklan-kamu-boncos-padahal-budgetnya-udah-gede",
  },
  {
    slug: "berapa-budget-ideal-digital-marketing-untuk-umkm-ini-cara-hitungnya",
    title: "Berapa Budget Ideal Digital Marketing untuk UMKM? Ini Cara Hitungnya",
    excerpt:
      "Bingung nentuin budget marketing? Ini cara hitung budget digital marketing yang realistis buat UMKM.",
    content:
      "Bingung nentuin budget marketing? Ini cara hitung budget digital marketing yang realistis buat UMKM.",
    author: "Tim Skena",
    date: "2026-07-17",
    category: "UMKM",
    tags: ["umkm", "budget"],
    source:
      "https://www.skena.co.id/blog/berapa-budget-ideal-digital-marketing-untuk-umkm-ini-cara-hitungnya",
  },
  {
    slug: "5-tanda-bisnis-kamu-butuh-bantuan-digital-marketing-agency-sekarang",
    title: "5 Tanda Bisnis Kamu Butuh Bantuan Digital Marketing Agency Sekarang",
    excerpt:
      "Marketing jalan tapi hasil nggak jelas? Kenali 5 tanda bisnis kamu udah waktunya dapat bantuan digital marketing agency.",
    content:
      "Marketing jalan tapi hasil nggak jelas? Kenali 5 tanda bisnis kamu udah waktunya dapat bantuan digital marketing agency.",
    author: "Tim Skena",
    date: "2026-07-10",
    category: "Digital Marketing",
    tags: ["agency", "digital marketing"],
    source:
      "https://www.skena.co.id/blog/5-tanda-bisnis-kamu-butuh-bantuan-digital-marketing-agency-sekarang",
  },
  {
    slug: "branding-vs-marketing",
    title: "Branding vs Marketing",
    excerpt:
      "Branding dan marketing sering disamakan padahal keduanya berbeda. Ini bedanya dan kenapa keduanya sama pentingnya.",
    content: `Branding dan marketing sering disamakan padahal keduanya berbeda. Ini bedanya dan kenapa keduanya sama pentingnya.

## Yang dibahas

- Apa itu branding?
- Apa itu marketing?
- Analogi yang paling mudah dipahami
- Perbedaan branding dan marketing secara konkret
- Mana yang harus dikerjakan duluan?
- Yang sering terjadi di bisnis Indonesia`,
    author: "Nadjwa Amalia Jufri",
    category: "Branding",
    tags: ["branding", "marketing"],
    source: "https://www.skena.co.id/blog/branding-vs-marketing",
  },
  {
    slug: "kenapa-followers-gak-boleh-lagi-jadi-target-kpi-utama",
    title: "Kenapa Followers Gak Boleh Lagi Jadi Target KPI Utama?",
    excerpt:
      "Banyak bisnis masih obsesi sama jumlah followers. Padahal followers tinggi belum tentu berarti bisnis kamu tumbuh.",
    content:
      "Banyak bisnis masih obsesi sama jumlah followers. Padahal followers tinggi belum tentu berarti bisnis kamu tumbuh.",
    author: "Tim Skena",
    date: "2026-06-23",
    category: "Media Sosial",
    tags: ["media sosial", "kpi"],
    source: "https://www.skena.co.id/blog/kenapa-followers-gak-boleh-lagi-jadi-target-kpi-utama",
  },
];
