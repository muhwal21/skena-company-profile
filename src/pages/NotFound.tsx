import { Link } from "react-router";
import Seo from "../components/ui/Seo";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <Seo title="Halaman tidak ditemukan" description="Halaman yang kamu cari tidak ditemukan." />
      <p className="font-display text-7xl font-bold text-slate-900">404</p>
      <p className="mt-3 text-text-muted">Halaman yang kamu cari tidak ditemukan.</p>
      <Link
        to="/"
        className="mt-6 inline-flex h-12 items-center gap-2 rounded-lg bg-skena-navy px-6 text-sm font-semibold text-white transition-colors hover:bg-skena-navy-dark"
      >
        <span aria-hidden="true" className="material-symbols-outlined text-lg">
          arrow_back
        </span>
        Kembali ke Beranda
      </Link>
    </div>
  );
}
