import HeroSection from "@/components/HeroSection";
import PartnerMarquee from "@/components/PartnerMarquee";
import ServicesGrid from "@/components/ServicesGrid";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <PartnerMarquee />
      <ServicesGrid />
      <Testimonials />
    </div>
  );
}
