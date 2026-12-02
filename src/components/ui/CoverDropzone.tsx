import { useEffect, useRef, useState, type DragEvent } from "react";

const MAX_SIZE = 5 * 1024 * 1024; // 5 MB

type Props = {
  file: File | null;
  onChange: (file: File | null) => void;
};

// Kotak untuk memilih atau menjatuhkan (drag & drop) gambar cover artikel
export default function CoverDropzone({ file, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const pick = (picked?: File) => {
    if (!picked) return;
    if (!picked.type.startsWith("image/")) {
      setError("File harus berupa gambar (JPG, PNG, atau WebP).");
      return;
    }
    if (picked.size > MAX_SIZE) {
      setError("Ukuran gambar maksimal 5 MB.");
      return;
    }
    setError("");
    onChange(picked);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    pick(event.dataTransfer.files[0]);
  };

  return (
    <div>
      <span className="text-sm font-semibold text-slate-900">Gambar cover</span>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => {
          pick(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      {preview ? (
        <div className="relative mt-1.5 overflow-hidden rounded-2xl border border-slate-200">
          <img src={preview} alt="Pratinjau cover" className="aspect-video w-full object-cover" />
          <div className="absolute top-3 right-3 flex gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="rounded-lg bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-900 shadow-sm hover:bg-white"
            >
              Ganti
            </button>
            <button
              type="button"
              onClick={() => onChange(null)}
              aria-label="Hapus cover"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-slate-900 shadow-sm hover:bg-white"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                close
              </span>
            </button>
          </div>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`mt-1.5 flex aspect-video w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 text-center transition-colors ${
            dragging
              ? "border-skena-navy bg-skena-blue/30"
              : "border-slate-300 bg-surface hover:border-skena-navy hover:bg-skena-blue/15"
          }`}
        >
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-[40px] text-skena-navy"
          >
            add_photo_alternate
          </span>
          <p className="text-sm font-semibold text-slate-900">
            Tarik gambar ke sini atau <span className="text-skena-pink">pilih file</span>
          </p>
          <p className="text-xs text-slate-500">
            JPG, PNG, atau WebP, maksimal 5 MB. Rasio 16:9 paling pas.
          </p>
        </div>
      )}

      <p className="mt-1 text-xs text-slate-500">
        Opsional. Kalau kosong, artikel memakai ilustrasi sesuai kategori.
      </p>
      {error && <p className="mt-1 text-sm font-semibold text-skena-pink">{error}</p>}
    </div>
  );
}
