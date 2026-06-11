import Navbar        from "@/components/Navbar";
import HeroSlider    from "@/components/HeroSlider";
import AboutSection  from "@/components/AboutSection";
import StatsBar      from "@/components/StatsBar";
import ServicesSection from "@/components/ServicesSection";
import CtaSection    from "@/components/CtaSection";
import NewsSection   from "@/components/NewsSection";
import Footer        from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="bg-[#26282B] min-h-screen">
      <Navbar />
      <HeroSlider />
      <AboutSection />
      <StatsBar />
      <ServicesSection />
      <CtaSection />
      <NewsSection />
      <Footer />
    </main>
  );
}
