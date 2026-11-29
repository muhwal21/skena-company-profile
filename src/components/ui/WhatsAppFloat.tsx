import { WHATSAPP_NUMBER } from "../../data/services";
import WhatsAppIcon from "./WhatsAppIcon";

const message = "Halo Skena, saya ingin konsultasi tentang kebutuhan brand saya.";

// Tombol WhatsApp melayang di pojok kanan bawah (tampil di semua halaman)
export default function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat Skena via WhatsApp"
      className="group fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg transition-transform hover:scale-105 sm:right-8 sm:bottom-8"
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="hidden pr-1 text-sm font-semibold sm:group-hover:inline">
        Chat via WhatsApp
      </span>
    </a>
  );
}
