import { useState } from "react";
import { Send, Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo.png";

const footerLinks = {
  company: [
    { label: "Home", href: "/" },
    { label: "About", href: "#" },
    { label: "Packages", href: "#packages" },
    { label: "Contact Us", href: "#contact" },
    { label: "Destinations", href: "#destinations" },
  ],
  regions: [
    { label: "Arunachal", href: "#" },
    { label: "Meghalaya", href: "#" },
    { label: "Uttarakhand", href: "#" },
    { label: "Uttar Pradesh", href: "#" },
    { label: "Himachal Pradesh", href: "#" },
  ],
  social: [
    { label: "Facebook", href: "#", icon: Facebook },
    { label: "Instagram", href: "#", icon: Instagram },
    { label: "Reddit", href: "#", icon: Twitter },
    { label: "Youtube", href: "#", icon: Youtube },
  ],
};

export const Footer = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Subscribed!",
      description: "You'll receive our latest updates and travel stories.",
    });
    setEmail("");
  };

  return (
    <footer className="bg-foreground text-primary-foreground py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Hidden Bharat" className="h-10 w-auto brightness-0 invert" />
              <span className="font-display text-xl font-bold">Hidden Bharat</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Connecting travelers with authentic, immersive journeys while empowering local communities.
            </p>
          </div>

          {/* Links - Company */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links - Regions */}
          <div>
            <h4 className="font-semibold mb-4">Explore Regions</h4>
            <ul className="space-y-3">
              {footerLinks.regions.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Subscribe to Newsletter</h4>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 h-11"
              />
              <Button variant="hero" size="default" className="px-4">
                <Send className="w-4 h-4" />
              </Button>
            </form>
            
            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {footerLinks.social.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/10 text-center">
          <p className="text-primary-foreground/50 text-sm">
            Copyright © {new Date().getFullYear()} | All rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};
