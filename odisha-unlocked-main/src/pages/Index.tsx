import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import TouristDestinations from "@/components/TouristDestinations";
import HotelSearch from "@/components/HotelSearch";
import CulturalExperiences from "@/components/CulturalExperiences";
import SmartRecommendations from "@/components/SmartRecommendations";
import InteractiveMap from "@/components/InteractiveMap";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <TouristDestinations />
      <HotelSearch />
      <CulturalExperiences />
      <SmartRecommendations />
      <InteractiveMap />
      <Footer />
    </div>
  );
};

export default Index;