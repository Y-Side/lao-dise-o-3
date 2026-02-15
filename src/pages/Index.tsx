import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import TextileHouses from "@/components/TextileHouses";
import EditorialNarrative from "@/components/EditorialNarrative";
import ServicesSection from "@/components/ServicesSection";
import AppointmentSection from "@/components/AppointmentSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <TextileHouses />
        <EditorialNarrative />
        <ServicesSection />
        <AppointmentSection />
      </main>
    </div>
  );
};

export default Index;
