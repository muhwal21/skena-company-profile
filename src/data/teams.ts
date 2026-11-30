// Peran yang dipakai untuk mensimulasikan daftar tim (data orang diambil dari randomuser.me)
export type Division = "Creative & Production" | "Operational" | "Sales & Marketing";

export const divisionsList: Division[] = [
  "Creative & Production",
  "Operational",
  "Sales & Marketing",
];

export const roles: { title: string; division: Division; bio: string }[] = [
  {
    title: "Graphic Designer",
    division: "Creative & Production",
    bio: "Mengubah ide dan brief klien menjadi visual yang konsisten dengan identitas brand.",
  },
  {
    title: "Videographer",
    division: "Creative & Production",
    bio: "Merekam event, dokumentasi, dan konten video untuk kebutuhan kampanye klien.",
  },
  {
    title: "Video Editor",
    division: "Creative & Production",
    bio: "Menyusun footage menjadi video yang rapi, padat, dan enak ditonton sampai akhir.",
  },
  {
    title: "Copywriter",
    division: "Creative & Production",
    bio: "Menulis caption, naskah, dan pesan kampanye yang sesuai dengan suara brand.",
  },
  {
    title: "Social Media Specialist",
    division: "Creative & Production",
    bio: "Merencanakan kalender konten dan memantau performa akun media sosial klien.",
  },
  {
    title: "Web Developer",
    division: "Creative & Production",
    bio: "Membangun website company profile dan e-commerce yang cepat serta responsif.",
  },
  {
    title: "Project Manager",
    division: "Operational",
    bio: "Menjaga setiap proyek berjalan sesuai jadwal, anggaran, dan kebutuhan klien.",
  },
  {
    title: "Finance & Admin",
    division: "Operational",
    bio: "Mengurus administrasi, penagihan, dan keuangan supaya operasional tetap lancar.",
  },
  {
    title: "Event Coordinator",
    division: "Operational",
    bio: "Mengatur alur acara, vendor, dan tim di lapangan dari persiapan sampai selesai.",
  },
  {
    title: "Account Executive",
    division: "Sales & Marketing",
    bio: "Menjadi penghubung utama antara klien dan tim Skena di setiap proyek.",
  },
  {
    title: "Business Development",
    division: "Sales & Marketing",
    bio: "Membuka peluang kerja sama baru dengan brand, instansi, dan mitra kreatif.",
  },
  {
    title: "Digital Marketing Strategist",
    division: "Sales & Marketing",
    bio: "Menyusun strategi iklan digital dan KOL agar kampanye tepat sasaran.",
  },
];
