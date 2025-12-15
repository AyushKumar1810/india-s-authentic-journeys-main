import { DestinationCard } from "./DestinationCard";
import temple1 from "@/assets/temple-1.jpg";
import temple2 from "@/assets/temple-2.jpg";
import temple3 from "@/assets/temple-3.jpg";

const destinations = [
  {
    image: temple1,
    title: "Adi Badri Temples",
    location: "Chamoli",
    description: "Group of ancient temples built by Adi Shankaracharya, part of the Panch Badri circuit.",
    tags: [
      { label: "Temple", type: "temple" as const },
      { label: "History", type: "adventure" as const },
    ],
  },
  {
    image: temple2,
    title: "Chopta Valley",
    location: "Uttarakhand",
    description: "Known as the Mini Switzerland of India, offering pristine meadows and stunning Himalayan views.",
    tags: [
      { label: "Adventure", type: "adventure" as const },
      { label: "Nature", type: "temple" as const },
    ],
  },
  {
    image: temple3,
    title: "Binsar Wildlife",
    location: "Almora",
    description: "A hidden sanctuary offering panoramic views of the great Himalayan peaks and rare wildlife.",
    tags: [
      { label: "Wildlife", type: "adventure" as const },
      { label: "Nature", type: "temple" as const },
    ],
  },
];

export const MustVisitSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-background" id="destinations">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 animate-fade-in-up">
            Must Visit Places
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
            Discover handpicked destinations that offer authentic, immersive experiences 
            away from the usual tourist crowds.
          </p>
        </div>

        {/* Destination Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {destinations.map((destination, index) => (
            <DestinationCard
              key={destination.title}
              {...destination}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
