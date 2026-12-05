import { useEffect, useState } from "react";
import { WHATSAPP_NUMBER } from "../../data/services";
import WhatsAppIcon from "./WhatsAppIcon";

const message = "Halo Skena, saya ingin konsultasi tentang kebutuhan brand saya.";
const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
const STORAGE_KEY = "skena-wa-bubble-closed";

// Tombol WhatsApp melayang + balon sapaan seperti Purwadhika (tampil di semua halaman)
export default function WhatsAppFloat() {
  const [showBubble, setShowBubble] = useState(false);

  useEffect(() => {
    // Balon muncul sebentar setelah halaman dibuka, kecuali sudah ditutup di sesi ini
    let closed = false;
    try {
      closed = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      closed = false;
    }
    if (closed) return;
    const timer = window.setTimeout(() => setShowBubble(true), 2000);
    return () => window.clearTimeout(timer);
  }, []);

  const closeBubble = () => {
    setShowBubble(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // abaikan kalau storage tidak tersedia
    }
  };

  return (
    <div className="fixed right-5 bottom-5 z-50 flex items-end gap-3 sm:right-8 sm:bottom-8">
      {showBubble && (
        <div className="animate-fade-in-up relative mb-1 hidden w-56 rounded-2xl rounded-br-sm bg-white p-4 pr-9 text-sm shadow-xl ring-1 ring-slate-200 sm:block">
          <button
            type="button"
            onClick={closeBubble}
            aria-label="Tutup sapaan"
            className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-700"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[16px]">
              close
            </span>
          </button>
          <a href={waLink} target="_blank" rel="noreferrer" className="block">
            <span className="block font-bold text-slate-900">Hi! 👋</span>
            <span className="mt-0.5 block leading-snug text-slate-600">
              Kamu bisa menghubungi kami via WhatsApp
            </span>
          </a>
        </div>
      )}

      <a
        href={waLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat Skena via WhatsApp"
        className="flex shrink-0 items-center justify-center rounded-full bg-[#25D366] p-3.5 text-white shadow-lg transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
