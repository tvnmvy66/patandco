import HeroSection from "@/components/hero-section";
import OfferSection from "@/components/offer-section";
import ProcessCraftSection from "@/components/process-craft-section";
import FaqContactSection from "@/components/faq-contact-section";

export default function Home() {
  return (
    <div className="bg-[#faf8f5]">
      <HeroSection />
      <OfferSection />
      <ProcessCraftSection />
      <FaqContactSection />
    </div>
  );
}
