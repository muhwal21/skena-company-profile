export type Testimonial = {
  name: string;
  role: string;
  company: string;
  companyLogo: string;
  photo: string;
  quote: string;
  service: string; // layanan yang dipakai klien, sama dengan judul di data/services.ts
};

// Testimoni asli dari halaman "Clients Testimony" company profile Skena (2024)
export const testimonials: Testimonial[] = [
  {
    name: "Valencia",
    role: "Social Media & Community Associate Manager",
    company: "Traveloka",
    service: "Digital Feature",
    companyLogo: "/images/clients/traveloka.webp",
    photo: "/images/testimonials/valencia.webp",
    quote:
      "Senang bekerja sama dengan Team Skena yang helpful dan selalu siaga. Team Skena juga inisiatif untuk memberikan solusi di setiap kebutuhan project, yang bahkan kadang di luar SOW. Output yang dihasilkan maksimal & profesional serta bisa merealisasikan konsep ide dengan sesuai. Walaupun project ini datang dari klien, Team Skena mempunyai sense of belonging yang tinggi sehingga karya yang dihasilkan tidak mengecewakan.",
  },
  {
    name: "Dinda Senja Astri",
    role: "Consumer Brand Experience",
    company: "PT XL Axiata Tbk",
    service: "Video Marketing",
    companyLogo: "/images/clients/xl-axiata.svg",
    photo: "/images/testimonials/dinda-senja-astri.webp",
    quote:
      "Team Skena sabar menerima feedback untuk pembuatan visual baik untuk mini games Instagram, visual serta GIF Instagram Story, plus dapat bonus materi visual lebih dari SOW yang telah disepakati.",
  },
  {
    name: "Maylia Usmani",
    role: "Account Manager SME Channel Coordinator Sulawesi",
    company: "PT Telkomsel",
    service: "Social Media Management",
    companyLogo: "/images/clients/telkomsel.svg",
    photo: "/images/testimonials/maylia-usmani.webp",
    quote:
      "Skena sangat profesional, knows their customer needs, cooperative, dan bisa meng-create serta memvisualisasikan secara optimal message yang diinginkan oleh kliennya sehingga ter-deliver dengan baik sampai ke targeted customer klien. Beyond expectation dan yang pasti harga negotiable.",
  },
];
