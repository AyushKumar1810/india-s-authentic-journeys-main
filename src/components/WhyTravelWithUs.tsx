import { Button } from "@/components/ui/button";
import { Plane } from "lucide-react";
import travelers from "@/assets/travelers-illustration.png";

const benefits = [
  "Less Crowded Places",
  "Locally researched Itineraries",
  "Premium experience without tourist traps",
  "Designed for Indian and global travelers",
  "Focus on comfort, safety, and authenticity",
];

export const WhyTravelWithUs = () => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side - Content */}
          <div className="order-2 lg:order-1">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 animate-fade-in-up">
              Why Travel With Us
            </h2>
            
            <p className="text-muted-foreground text-lg mb-8 animate-fade-in-up animation-delay-100">
              Why Travelers Choose HiddenBharat
            </p>
            
            <ul className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3 text-foreground animate-fade-in-up"
                  style={{ animationDelay: `${(index + 2) * 100}ms` }}
                >
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            
            <Button variant="hero" size="lg" className="gap-2 animate-fade-in-up animation-delay-400">
              <Plane className="w-5 h-5" />
              <span>Book Trip Now</span>
            </Button>
          </div>

          {/* Right Side - Image */}
          <div className="order-1 lg:order-2 flex justify-center animate-fade-in-up">
            <div className="relative">
              {/* Decorative background */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl blur-xl" />
              
              <img
                src={travelers}
                alt="Happy travelers exploring India"
                className="relative w-full max-w-md rounded-2xl shadow-card animate-float"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
