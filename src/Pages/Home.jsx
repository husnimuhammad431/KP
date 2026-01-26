import HeroSection from "@/components/home/HeroSection";
import ServicesPreview from "@/components/home/ServicesPreview";
import ChatbotHighlight from "@/components/home/ChatbotHighlight";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import NIBVerification from "@/components/home/NIBVerification";
import CategoriesPreview from "@/components/home/CategoriesPreview";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ServicesPreview />
      <ChatbotHighlight />
      <WhyChooseUs />
      <NIBVerification />
      <CategoriesPreview />
    </div>
  );
}
