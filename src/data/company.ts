// Data kontak & kantor sesuai halaman kontak Company Profile SKENA 2025
export const COMPANY = {
  legalName: "PT Skena Wahana Kreatif",
  tagline: "Where creativity meets results.",
  phone: "+62 811-4220-204",
  email: "halo@skena.co.id",
  website: "https://skena.co.id",
};

export const COMPANY_PROFILE_PDF =
  "https://downloads.ctfassets.net/vgp5nv4v00bc/6aqstgtqmL2KWSiQD30FmN/881c001aa7693293552e22839000ab52/COMPANY_PROFILE_SKENA_2025__1_.pdf";

export const offices = [
  {
    city: "Jakarta",
    address:
      "Jl. Darmawangsa-X No. A20, RT.9/RW.4, Cipete Utara, Kec. Kebayoran Baru, Jakarta Selatan 12160",
  },
  {
    city: "Makassar",
    address: "Browcyl, Lantai 2, Jl. Letjen Hertasning Blok B No. 5",
  },
];

export type SocialName = "instagram" | "tiktok" | "facebook" | "linkedin";

// Semua akun memakai nama skena.co.id
export const socials: { name: SocialName; label: string; href: string }[] = [
  { name: "instagram", label: "Instagram", href: "https://www.instagram.com/skena.co.id" },
  { name: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@skena.co.id" },
  { name: "facebook", label: "Facebook", href: "https://www.facebook.com/skena.co.id" },
  { name: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/skenaindonesia/" },
];
