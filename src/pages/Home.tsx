import CaseStudies from "../sections/home/CaseStudies";
import Hero from "../sections/home/Hero";
import Methodology from "../sections/home/Methodology";
import Portfolio from "../sections/home/Portfolio";
import Services from "../sections/home/Services";
import StatsBar from "../sections/home/StatsBar";
import TrustedBrands from "../sections/home/TrustedBrands";
import WhyUs from "../sections/home/WhyUs";

// Alur: siapa Skena → kenapa Skena → layanan → cara kerja → bukti (karya & studi kasus)
export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <TrustedBrands />
      <WhyUs />
      <Services />
      <Methodology />
      <Portfolio />
      <CaseStudies />
    </>
  );
}
