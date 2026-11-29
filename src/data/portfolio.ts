export type PortfolioCategory = "branding" | "web" | "social";

export type Project = {
  title: string;
  label: string;
  image: string;
  category: PortfolioCategory;
  row: 1 | 2;
};

export const portfolioFilters: { label: string; value: PortfolioCategory | "all" }[] = [
  { label: "Semua Proyek", value: "all" },
  { label: "Branding & Design", value: "branding" },
  { label: "Website Development", value: "web" },
  { label: "Social Media", value: "social" },
];

export const projects: Project[] = [
  // Baris 1 (bergerak ke kiri)
  {
    title: "Bank Sulselbar Prosperity Kit",
    label: "Branding & Design",
    image: "/images/portfolio/bank-sulselbar-prosperity-kit.jpg",
    category: "branding",
    row: 1,
  },
  {
    title: "Jakarta Sports Week",
    label: "Event Branding",
    image: "/images/portfolio/jakarta-sports-week.jpg",
    category: "branding",
    row: 1,
  },
  {
    title: "Bank BTN",
    label: "Website Development",
    image: "/images/portfolio/bank-btn-website.jpg",
    category: "web",
    row: 1,
  },
  {
    title: "Bosch Home Appliance",
    label: "Social Media Management",
    image: "/images/portfolio/bosch-social-media.jpg",
    category: "social",
    row: 1,
  },
  // Baris 2 (bergerak ke kanan)
  {
    title: "Browcyl",
    label: "Brand Identity",
    image: "/images/portfolio/browcyl-branding.jpg",
    category: "branding",
    row: 2,
  },
  {
    title: "PSM Makassar",
    label: "Website Development",
    image: "/images/portfolio/psm-makassar-website.jpg",
    category: "web",
    row: 2,
  },
  {
    title: "Telkomsel RoaMAX",
    label: "Social Media Management",
    image: "/images/portfolio/telkomsel-roamax.jpg",
    category: "social",
    row: 2,
  },
  {
    title: "Kalla Fair",
    label: "Website Development",
    image: "/images/portfolio/kalla-fair-website.jpg",
    category: "web",
    row: 2,
  },
];
