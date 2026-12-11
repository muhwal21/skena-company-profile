import { Suspense } from "react";
import { Outlet } from "react-router";
import Footer from "./Footer";
import Navbar from "./Navbar";
import ScrollManager from "./ScrollManager";
import VideoModal from "../ui/VideoModal";
import WhatsAppFloat from "../ui/WhatsAppFloat";
import { Toaster } from "react-hot-toast";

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
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            fontFamily: "Plus Jakarta Sans, sans-serif",
            fontSize: "14px",
            color: "#2b2e71",
          },
          success: { iconTheme: { primary: "#2b2e71", secondary: "#fff" } },
          error: { iconTheme: { primary: "#cf2f55", secondary: "#fff" } },
        }}
      />
    </div>
  );
}
