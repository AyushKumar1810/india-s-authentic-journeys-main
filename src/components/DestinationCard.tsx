import { MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DestinationCardProps {
  image: string;
  title: string;
  location: string;
  description: string;
  tags: { label: string; type: "adventure" | "temple" }[];
  delay?: number;
}

export const DestinationCard = ({
  image,
  title,
  location,
  description,
  tags,
  delay = 0,
}: DestinationCardProps) => {
  return (
    <div 
      className="bg-card rounded-2xl overflow-hidden card-elevated group"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Tags */}
        <div className="absolute top-3 left-3 flex gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className={`badge-tag ${
                tag.type === "adventure" ? "badge-adventure" : "badge-temple"
              }`}
            >
              {tag.label}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-3">
          <MapPin className="w-4 h-4" />
          <span>{location}</span>
        </div>
        
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {description}
        </p>
        
        <Button variant="outline" size="sm" className="group/btn">
          <span>Explore Now</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
        </Button>
      </div>
    </div>
  );
};
