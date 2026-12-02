import { useEffect } from "react";
import { useVideoModal } from "../../store/videoModal";

// Pemutar video layar penuh (dipasang sekali di Layout)
export default function VideoModal() {
  const { src, title, close } = useVideoModal();

  // Tutup dengan tombol Esc & kunci scroll halaman saat terbuka
  useEffect(() => {
    if (!src) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [src, close]);

  if (!src) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={close}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
    >
      <div className="relative" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={close}
          aria-label="Tutup video"
          className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30"
        >
          <span aria-hidden="true" className="material-symbols-outlined">
            close
          </span>
        </button>
        <video
          key={src}
          src={src}
          controls
          autoPlay
          playsInline
          className="max-h-[85vh] max-w-[92vw] rounded-2xl bg-black shadow-2xl"
        />
        <p className="mt-3 text-center text-sm font-semibold text-white/90">{title}</p>
      </div>
    </div>
  );
}
