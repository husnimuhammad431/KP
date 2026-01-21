import HeroSection from "@/components/home/HeroSection";
import ServicesPreview from "@/components/home/ServicesPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import NIBVerification from "@/components/home/NIBVerification";
import CategoriesPreview from "@/components/home/CategoriesPreview";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ServicesPreview />
      <WhyChooseUs />
      <NIBVerification />
      <CategoriesPreview />
      <CTASection />
    </div>
  );
}
