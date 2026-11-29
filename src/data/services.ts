export type ServiceCategory = "branding" | "web" | "social" | "video" | "event";

export type Service = {
  id: string;
  title: string;
  category: ServiceCategory;
  tags: string[];
  desc: string;
  waText: string;
};

export const WHATSAPP_NUMBER = "6281142220204";

export const serviceFilters: { label: string; value: ServiceCategory | "all" }[] = [
  { label: "Semua Layanan", value: "all" },
  { label: "Branding & Strategy", value: "branding" },
  { label: "Website Development", value: "web" },
  { label: "Social Media Management", value: "social" },
  { label: "Video & Documentation", value: "video" },
  { label: "Event & Activation", value: "event" },
];

export const services: Service[] = [
  {
    id: "branding",
    title: "Branding Design & Strategy",
    category: "branding",
    tags: ["Full Retainer", "On Demand", "Sprint 4-6 mgg"],
    desc: "Rancang identitas merek komprehensif mulai dari brand story, panduan visual, hingga standarisasi brandbook lengkap.",
    waText: "Halo Skena, saya tertarik konsultasi Branding Design",
  },
  {
    id: "website",
    title: "Website Development",
    category: "web",
    tags: ["Custom Build", "Next.js/WP", "4-8 minggu"],
    desc: "Solusi web kustom berperforma tinggi, responsif, dan siap berkembang mendukung konversi bisnis Anda.",
    waText: "Halo Skena, saya tertarik konsultasi Website Development",
  },
  {
    id: "social",
    title: "Social Media Management",
    category: "social",
    tags: ["Monthly Retainer", "End-to-end", "Kontrak 3/6 bln"],
    desc: "Perencanaan hingga publikasi harian, memproduksi konten scroll-stopping dan menumbuhkan engagement audiens.",
    waText: "Halo Skena, saya tertarik konsultasi Social Media",
  },
  {
    id: "video",
    title: "Video Production",
    category: "video",
    tags: ["Shooting Day", "Post-prod", "2-4 minggu"],
    desc: "Produksi video komprehensif mulai dari kampanye iklan digital, social media reel, hingga company profile sinematik.",
    waText: "Halo Skena, saya tertarik konsultasi Video Production",
  },
  {
    id: "kol",
    title: "KOL Management",
    category: "social",
    tags: ["Talent Scouting", "Campaign", "All Platform"],
    desc: "Menghubungkan brand dengan figur influencer relevan dengan eksekusi brief profesional dan tracking ROI.",
    waText: "Halo Skena, saya tertarik konsultasi KOL Management",
  },
  {
    id: "event",
    title: "Event Management",
    category: "event",
    tags: ["On Ground", "Concept", "Full Day"],
    desc: "Perencanaan konsep hingga eksekusi panggung on-ground untuk menciptakan pengalaman brand berkesan tinggi.",
    waText: "Halo Skena, saya tertarik konsultasi Event Management",
  },
  {
    id: "digital",
    title: "Digital Feature",
    category: "event",
    tags: ["AR/AI Filter", "Interactive", "2-3 minggu"],
    desc: "Pengembangan branded AI Filters, AR effects, dan aset digital interaktif untuk meningkatkan interaksi brand.",
    waText: "Halo Skena, saya tertarik konsultasi Digital Feature",
  },
  {
    id: "documentation",
    title: "Documentation",
    category: "video",
    tags: ["Photo & Video", "High-Res", "On Site"],
    desc: "Dokumentasi visual foto dan sinema berkualitas tinggi untuk milestone korporasi dan aktivasi merek.",
    waText: "Halo Skena, saya tertarik konsultasi Dokumentasi",
  },
];
