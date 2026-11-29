import { Outlet } from "react-router";
import Navbar from "./Navbar";
import VideoModal from "../ui/VideoModal";
import WhatsAppFloat from "../ui/WhatsAppFloat";

export default function Layout() {
  return (
    <div className="min-h-screen bg-surface text-text-main antialiased">
      <Navbar />
      {/* pt-32 = ruang untuk navbar yang fixed di atas */}
      <main className="w-full pt-32">
        <Outlet />
      </main>
      <WhatsAppFloat />
      <VideoModal />
    </div>
  );
}
