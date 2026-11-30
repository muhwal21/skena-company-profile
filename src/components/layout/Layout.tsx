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
      {/* pt-28 = ruang untuk navbar melayang di atas */}
      <main className="w-full pt-28">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
      <VideoModal />
    </div>
  );
}
