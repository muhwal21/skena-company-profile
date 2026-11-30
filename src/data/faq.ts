import { services } from "./services";

export type FaqItem = {
  question: string;
  answer: string;
};

const serviceList = services.map((s) => s.title).join(", ");

// Semua jawaban diambil dari Company Profile SKENA 2025
export const faqs: FaqItem[] = [
  {
    question: "Apa itu Skena?",
    answer:
      "Skena (PT Skena Wahana Kreatif) adalah digital creative agency yang berdiri pada Januari 2020 di Jakarta, didirikan oleh empat anak muda kreatif. Berawal dari satu meja, kini tim Skena berbasis di Jakarta dan Makassar.",
  },
  {
    question: "Layanan apa saja yang tersedia di Skena?",
    answer: `Ada sembilan layanan: ${serviceList}.`,
  },
  {
    question: "Bagaimana alur kerja sebuah proyek?",
    answer:
      "Setiap proyek melewati empat tahap: Discover (riset brand, pasar, dan audiens), Execute (konsep kreatif dan produksi), Refining (penyempurnaan berdasarkan masukan klien), lalu Launch (peluncuran dan aktivasi).",
  },
  {
    question: "Apakah Skena hanya melayani klien di Makassar?",
    answer:
      "Tidak. Skena punya tim di Jakarta dan Makassar, dan sudah bekerja sama dengan brand serta instansi dari berbagai daerah, seperti Telkomsel, Gojek, Bank BTN, dan Jakarta Sports Week.",
  },
  {
    question: "Di mana alamat kantor Skena?",
    answer:
      "Jakarta: Jl. Darmawangsa-X No. A20, Cipete Utara, Kebayoran Baru, Jakarta Selatan. Makassar: Browcyl lantai 2, Jl. Letjen Hertasning Blok B No. 5.",
  },
  {
    question: "Bagaimana cara memulai kerja sama?",
    answer:
      "Hubungi kami lewat WhatsApp di +62 811-4220-204 atau email ke halo@skena.co.id. Ceritakan kebutuhan brand kamu, dan kita diskusikan bersama.",
  },
];
