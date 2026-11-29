export type ServiceCategory = "branding" | "web" | "social" | "video" | "event";

export type Service = {
  id: string;
  title: string;
  category: ServiceCategory;
  tags: string[];
  desc: string;
  waText: string;
};

export const WHATSAPP_NUMBER = "628114220204";

export const serviceFilters: { label: string; value: ServiceCategory | "all" }[] = [
  { label: "Semua Layanan", value: "all" },
  { label: "Branding & Design", value: "branding" },
  { label: "Website Development", value: "web" },
  { label: "Social Media & KOL", value: "social" },
  { label: "Video & Documentation", value: "video" },
  { label: "Event & Activation", value: "event" },
];

export const services: Service[] = [
  {
    id: "branding",
    title: "Branding & Design",
    category: "branding",
    tags: ["Research & Ideation", "Brand Identity", "Marketing Collaterals"],
    desc: "Strategi dan desain brand yang kuat dan menyeluruh sebagai fondasi pemasaran untuk hari ini dan masa depan.",
    waText: "Halo Skena, saya tertarik konsultasi Branding & Design",
  },
  {
    id: "website",
    title: "Website Development",
    category: "web",
    tags: ["Company Profile", "E-Commerce", "UI/UX Design"],
    desc: "Website berbasis storytelling dengan desain custom yang human-centered dan berfokus pada konversi.",
    waText: "Halo Skena, saya tertarik konsultasi Website Development",
  },
  {
    id: "social",
    title: "Social Media Management",
    category: "social",
    tags: ["Strategy & Planning", "Content Production", "Ads Activation"],
    desc: "Strategi pemasaran digital omnichannel, mulai dari riset, perencanaan, produksi konten, hingga laporan.",
    waText: "Halo Skena, saya tertarik konsultasi Social Media Management",
  },
  {
    id: "video",
    title: "Video Marketing",
    category: "video",
    tags: ["Promotional Video", "Motion Graphics", "Company Profile"],
    desc: "Produksi video promosi, motion graphics, company profile, web series, hingga video animasi.",
    waText: "Halo Skena, saya tertarik konsultasi Video Marketing",
  },
  {
    id: "kol",
    title: "KOL/Influencer Marketing",
    category: "social",
    tags: ["KOL Scouting", "Campaign Strategy", "Analytic & Reporting"],
    desc: "Pencarian KOL, penyusunan brief, hingga laporan performa untuk memperkuat kampanye brand Anda.",
    waText: "Halo Skena, saya tertarik konsultasi KOL/Influencer Marketing",
  },
  {
    id: "event",
    title: "Event Management",
    category: "event",
    tags: ["Offline/Virtual/Hybrid", "Launching & Press Con", "Workshop & Bootcamp"],
    desc: "Konsep dan eksekusi event yang efektif untuk menghubungkan brand dengan audiens secara langsung.",
    waText: "Halo Skena, saya tertarik konsultasi Event Management",
  },
  {
    id: "digital",
    title: "Digital Feature",
    category: "event",
    tags: ["Sticker GIF", "Filter Instagram", "Filter Zoom"],
    desc: "Fitur digital interaktif seperti sticker GIF dan filter media sosial untuk meningkatkan engagement.",
    waText: "Halo Skena, saya tertarik konsultasi Digital Feature",
  },
  {
    id: "documentation",
    title: "Documentation",
    category: "video",
    tags: ["Event Documentation", "Company Profile", "Annual Report"],
    desc: "Dokumentasi foto dan video berkualitas untuk event, company profile, hingga laporan tahunan.",
    waText: "Halo Skena, saya tertarik konsultasi Documentation",
  },
  {
    id: "collaboration",
    title: "Collaboration/Partnership",
    category: "event",
    tags: ["Mentoring Partner", "Creative Partner", "Customized Collaboration"],
    desc: "Kolaborasi event, promosi bersama, hingga kegiatan sosial untuk tumbuh bersama.",
    waText: "Halo Skena, saya tertarik konsultasi Collaboration/Partnership",
  },
];
