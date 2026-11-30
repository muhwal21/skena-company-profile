export type Project = {
  client: string;
  title: string;
  service: string;
  year?: string;
  desc: string;
  image: string;
};

// Dua proyek pertama adalah studi kasus utama (dari company profile Skena)
export const projects: Project[] = [
  {
    client: "Bank Sulselbar",
    title: "Brand Guidelines Book",
    service: "Branding & Design",
    year: "2024",
    desc: "Menyusun Brand Guidelines Book agar komunikasi Bank Sulselbar konsisten, lengkap dengan materi turunannya.",
    image: "/images/case-studies/bank-sulselbar-brand-guidelines.webp",
  },
  {
    client: "Dinas Pariwisata Kota Makassar",
    title: "Kehadiran Digital yang Konsisten",
    service: "Digital Activation",
    year: "2021",
    desc: "Mendampingi dari brand guidelines digital dan social media playbook hingga melatih tim digital mereka.",
    image: "/images/case-studies/dispar-makassar.webp",
  },
  {
    client: "Jakarta Sports Week",
    title: "Identitas Visual Event Olahraga",
    service: "Event Branding",
    year: "2025",
    desc: "Membangun branding event dari nol untuk wadah komunitas olahraga, kompetisi, dan hiburan di Jakarta.",
    image: "/images/portfolio/jakarta-sports-week.webp",
  },
  {
    client: "Bank BTN",
    title: "Website Kampanye Bank BTN",
    service: "Website Development",
    year: "2022",
    desc: "Website kampanye Bank BTN untuk promo KPR 6,99% dan peringatan ulang tahun ke-70 BTN.",
    image: "/images/portfolio/bank-btn-website.webp",
  },
  {
    client: "Bosch Home Appliance",
    title: "Konten Media Sosial Bosch",
    service: "Social Media Management",
    year: "2025",
    desc: "Klien multinasional pertama Skena: strategi media sosial, konten, iklan, hingga KOL untuk pasar Indonesia.",
    image: "/images/portfolio/bosch-social-media.webp",
  },
  {
    client: "Browcyl",
    title: "Identitas Brand Browcyl",
    service: "Brand Identity",
    year: "2024",
    desc: "Rebranding brownies pisang asal Makassar agar lebih elegan, dengan elemen pisang sebagai ciri utamanya.",
    image: "/images/portfolio/browcyl-branding.webp",
  },
  {
    client: "PSM Makassar",
    title: "Website Klub PSM Makassar",
    service: "Website Development",
    year: "2022",
    desc: "Website resmi klub PSM Makassar dengan berita, hasil dan jadwal, klasemen, galeri, serta PSM TV.",
    image: "/images/portfolio/psm-makassar-website.webp",
  },
  {
    client: "Telkomsel",
    title: "Kampanye Media Sosial RoaMAX",
    service: "Social Media Management",
    year: "2025",
    desc: "Mengelola media sosial RoaMAX, paket roaming baru Telkomsel, untuk meningkatkan awareness kampanye.",
    image: "/images/portfolio/telkomsel-roamax.webp",
  },
  {
    client: "Kalla Fair",
    title: "Website Event Kalla Fair",
    service: "Website Development",
    year: "2021",
    desc: "Website event Kalla Fair 2021 dari Kalla Group, berisi jadwal acara, klaim hadiah, dan info promo.",
    image: "/images/portfolio/kalla-fair-website.webp",
  },
];
