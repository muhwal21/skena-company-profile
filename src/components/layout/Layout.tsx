import { Suspense } from "react";
import { Outlet } from "react-router";
import Footer from "./Footer";
import Navbar from "./Navbar";
import ScrollManager from "./ScrollManager";
import VideoModal from "../ui/VideoModal";
import WhatsAppFloat from "../ui/WhatsAppFloat";

export default function Layout() {
  return (
    <div className="min-h-screen bg-surface text-text-main antialiased">
      <ScrollManager />
      <Navbar />
      {/* pt-18 = ruang untuk navbar yang menempel di atas */}
      <main className="min-h-screen w-full pt-18">
        {/* Tampil sebentar saat halaman baru sedang diunduh */}
        <Suspense
          fallback={
            <div className="flex min-h-[60vh] items-center justify-center" role="status">
              <span className="h-10 w-10 animate-spin rounded-full border-4 border-skena-blue border-t-skena-navy" />
              <span className="sr-only">Memuat halaman</span>
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFloat />
      <VideoModal />
    </div>
  );
}
