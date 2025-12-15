import { CheckCircle, Map, Compass, Sparkles, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import explorer from "@/assets/explorer.jpg";

const features = [
  { icon: CheckCircle, label: "Complete Travel Support" },
  { icon: Map, label: "Personalized Travel Itineraries" },
  { icon: Compass, label: "Destination Discovery" },
  { icon: Sparkles, label: "Premium Yet Practical" },
];

export const OneStopSolution = () => {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side - Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary to-primary/20 hidden sm:block" />
            
            {/* Timeline Items */}
            <div className="space-y-8">
              {features.map((feature, index) => (
                <div
                  key={feature.label}
                  className="flex items-center gap-6 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Dot */}
                  <div className="relative z-10 w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-glow flex-shrink-0">
                    <feature.icon className="w-4 h-4 text-primary-foreground" />
                  </div>
                  
                  {/* Label */}
                  <span className="text-foreground font-medium text-lg">
                    {feature.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="text-center lg:text-left">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 animate-fade-in-up">
              One Stop Solution{" "}
              <span className="text-gradient">For Your Trips</span>
            </h2>
            
            <div className="relative mt-10 animate-fade-in-up animation-delay-200">
              <div className="relative rounded-2xl overflow-hidden shadow-card">
                <img
                  src={explorer}
                  alt="Explorer at ancient temple"
                  className="w-full h-64 lg:h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
                
                {/* CTA Overlay */}
                <div className="absolute bottom-6 left-6 right-6 text-center">
                  <h3 className="font-display text-2xl font-bold text-primary-foreground mb-4">
                    Plan Your Trip Now
                  </h3>
                  <Button variant="hero" size="lg" className="gap-2">
                    <Calendar className="w-5 h-5" />
                    <span>Enquire Now</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
