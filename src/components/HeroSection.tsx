import { Search, MapPin, Sun, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center hero-gradient pt-20 lg:pt-24 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight mb-6 animate-fade-in-up">
            Uncover India's{" "}
            <span className="text-gradient">Hidden Gems</span>
          </h1>
          
          {/* Subheading */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up animation-delay-100">
            A premium marketplace connecting travelers with authentic, off-the-beaten-path 
            destinations while empowering local communities through sustainable tourism.
          </p>
          
          {/* Search Bar */}
          <div className="bg-card rounded-2xl shadow-card p-2 sm:p-3 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-0">
              {/* Destination */}
              <div className="flex items-center gap-3 px-4 py-3 sm:border-r border-border flex-1">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="text-left flex-1">
                  <p className="text-xs text-muted-foreground">Destination</p>
                  <select className="w-full bg-transparent font-medium text-foreground focus:outline-none cursor-pointer">
                    <option>Hawa Mahal</option>
                    <option>Uttarakhand</option>
                    <option>Rajasthan</option>
                    <option>Kerala</option>
                    <option>Himachal Pradesh</option>
                  </select>
                </div>
              </div>
              
              {/* Season */}
              <div className="flex items-center gap-3 px-4 py-3 sm:border-r border-border flex-1">
                <Sun className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="text-left flex-1">
                  <p className="text-xs text-muted-foreground">Season</p>
                  <select className="w-full bg-transparent font-medium text-foreground focus:outline-none cursor-pointer">
                    <option>Summer</option>
                    <option>Monsoon</option>
                    <option>Autumn</option>
                    <option>Winter</option>
                  </select>
                </div>
              </div>
              
              {/* Region */}
              <div className="flex items-center gap-3 px-4 py-3 flex-1">
                <Settings2 className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="text-left flex-1">
                  <p className="text-xs text-muted-foreground">Region</p>
                  <select className="w-full bg-transparent font-medium text-foreground focus:outline-none cursor-pointer">
                    <option>Rajasthan</option>
                    <option>North India</option>
                    <option>South India</option>
                    <option>East India</option>
                    <option>West India</option>
                  </select>
                </div>
              </div>
              
              {/* Search Button */}
              <Button variant="hero" size="lg" className="sm:ml-2 gap-2">
                <Search className="w-5 h-5" />
                <span>Search</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
