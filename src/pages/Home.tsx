import Faq from "../sections/home/Faq";
import Seo from "../components/ui/Seo";
import Hero from "../sections/home/Hero";
import Methodology from "../sections/home/Methodology";
import Portfolio from "../sections/home/Portfolio";
import Services from "../sections/home/Services";
import StatsBar from "../sections/home/StatsBar";
import Testimonials from "../sections/home/Testimonials";
import TrustedBrands from "../sections/home/TrustedBrands";
import AboutPreview from "../sections/home/AboutPreview";
import WhyUs from "../sections/home/WhyUs";

// Alur: siapa Skena → kenapa Skena → layanan → cara kerja → bukti (karya & testimoni) → FAQ
export default function Home() {
  return (
    <>
      <Seo
        title="Ekosistem Solusi Digital & Akselerasi Brand"
        description="Skena adalah digital creative agency di Jakarta dan Makassar untuk branding, website, social media, KOL, video, dan event. Dipercaya 50+ brand dan instansi sejak 2020."
      />
      <Hero />
      <StatsBar />
      <TrustedBrands />
      <AboutPreview />
      <WhyUs />
      <Services />
      <Methodology />
      <Portfolio />
      <Testimonials />
      <Faq />
    </>
  );
}
