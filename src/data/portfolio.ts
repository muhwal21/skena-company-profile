export type PortfolioCategory = "branding" | "web" | "mobile";

export type Project = {
  title: string;
  label: string;
  image: string;
  category: PortfolioCategory;
  row: 1 | 2;
};

export const portfolioFilters: { label: string; value: PortfolioCategory | "all" }[] = [
  { label: "Semua Proyek", value: "all" },
  { label: "Branding & Packaging", value: "branding" },
  { label: "Web & Platform", value: "web" },
  { label: "Mobile App & UI/UX", value: "mobile" },
];

export const projects: Project[] = [
  // Baris 1 (bergerak ke kiri)
  {
    title: "Bank Sulselbar Mobile",
    label: "Mobile App & Fintech",
    image: "/images/mobile-apps.jpg",
    category: "mobile",
    row: 1,
  },
  {
    title: "Kalla Brand Ecosystem",
    label: "Branding & Packaging",
    image: "/images/company-profile.jpg",
    category: "branding",
    row: 1,
  },
  {
    title: "Gojek Timur Hyperlocal",
    label: "Digital Campaign",
    image: "/images/brainstorm.jpg",
    category: "branding",
    row: 1,
  },
  {
    title: "Telkomsel SME Portal",
    label: "Web & Headless CMS",
    image: "/images/team-office.jpg",
    category: "web",
    row: 1,
  },
  // Baris 2 (bergerak ke kanan)
  {
    title: "SaaS Analytics Engine",
    label: "UI/UX Design",
    image: "/images/team-office.jpg",
    category: "mobile",
    row: 2,
  },
  {
    title: "Artisan Coffee Roasters",
    label: "Packaging & Identity",
    image: "/images/brainstorm.jpg",
    category: "branding",
    row: 2,
  },
  {
    title: "Smart City Dashboard",
    label: "Public Tech Platform",
    image: "/images/mobile-apps.jpg",
    category: "web",
    row: 2,
  },
  {
    title: "National TVC Campaign",
    label: "Video Production",
    image: "/images/company-profile.jpg",
    category: "branding",
    row: 2,
  },
];
