import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MustVisitSection } from "@/components/MustVisitSection";
import { OneStopSolution } from "@/components/OneStopSolution";
import { WhyTravelWithUs } from "@/components/WhyTravelWithUs";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <MustVisitSection />
        <OneStopSolution />
        <WhyTravelWithUs />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
