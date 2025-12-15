import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const features = [
  "Personalized travel guidance, not generic packages",
  "Curated itineraries based on your interests and pace",
  "Honest destination advice from local research",
  "No spam. No pressure. Just meaningful travel help",
  "End-to-end planning support across India",
];

const TARGET_EMAIL =
  import.meta.env.VITE_CONTACT_TARGET_EMAIL ?? "ayushsri1810@gmail.com";

export const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    description: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(TARGET_EMAIL)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
            name: formData.fullName,
            message: formData.description,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to send message right now. Please try again.");
      }

      toast({
        title: "Message sent!",
        description: "We will reply to you within 24 hours.",
      });
      setFormData({ email: "", fullName: "", description: "" });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong while sending your message.";

      toast({
        variant: "destructive",
        title: "Message failed",
        description: message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-secondary/30" id="contact">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Side - Benefits */}
          <div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-8 animate-fade-in-up">
              Want to Connect
            </h2>
            
            <ul className="space-y-5">
              {features.map((feature, index) => (
                <li
                  key={feature}
                  className="flex items-start gap-4 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side - Form */}
          <div className="animate-fade-in-up animation-delay-200">
            <form
              onSubmit={handleSubmit}
              className="bg-card rounded-2xl shadow-card p-6 lg:p-8 space-y-6"
            >
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Email
                </label>
                <Input
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="h-12"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Full Name
                </label>
                <Input
                  type="text"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  required
                  className="h-12"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Destiny Description
                </label>
                <Textarea
                  placeholder="Tell us about your dream destination and travel preferences..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={4}
                  required
                />
              </div>
              
              <Button
                variant="hero"
                size="lg"
                className="w-full gap-2"
                type="submit"
                disabled={isSubmitting}
              >
                <Send className="w-5 h-5" />
                <span>{isSubmitting ? "Sending..." : "Connect"}</span>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
