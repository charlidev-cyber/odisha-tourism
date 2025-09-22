import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { 
  Globe, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Heart,
  Star
} from "lucide-react";

const Footer = () => {
  const destinations = [
    "Puri - Jagannath Temple",
    "Konark - Sun Temple", 
    "Bhubaneswar - Temple City",
    "Chilika Lake",
    "Dhauli - Peace Pagoda",
    "Cuttack - Silver City"
  ];

  const experiences = [
    "Odissi Dance Classes",
    "Temple Architecture Tours", 
    "Beach Resorts",
    "Wildlife Sanctuaries",
    "Cultural Festivals",
    "Artisan Villages"
  ];

  const hotels = [
    "Heritage Hotels",
    "Beach Resorts",
    "Eco Resorts", 
    "Budget Hotels",
    "Palace Hotels",
    "Wellness Retreats"
  ];

  return (
    <footer className="bg-gradient-ocean text-secondary-foreground">
      <div className="container mx-auto px-4">
        {/* Newsletter Section */}
        <div className="py-12 text-center border-b border-secondary-foreground/20">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Stay Connected with Odisha</h3>
            <p className="text-secondary-foreground/80 mb-6">
              Get AI-powered travel insights, cultural event updates, and exclusive hotel deals
            </p>
            <div className="flex gap-4 max-w-md mx-auto">
              <Input 
                placeholder="Enter your email"
                className="bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/60"
              />
              <Button variant="hero" className="shadow-temple">
                <Mail className="w-4 h-4 mr-2" />
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-hero rounded-xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Odisha Smart Tourism</h2>
                <p className="text-sm text-secondary-foreground/80">AI-Powered Cultural Discovery</p>
              </div>
            </div>
            <p className="text-secondary-foreground/80 mb-6 leading-relaxed">
              India's most innovative tourism platform, connecting travelers with authentic 
              Odisha experiences through AI recommendations, cultural immersion, and 
              sustainable travel practices.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-temple-gold">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <span className="text-sm">4.9/5 from 2,500+ travelers</span>
            </div>
          </div>

          {/* Popular Destinations */}
          <div>
            <h4 className="font-bold text-lg mb-4">Popular Destinations</h4>
            <ul className="space-y-3">
              {destinations.map((destination, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors duration-200 text-sm"
                  >
                    {destination}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Experiences */}
          <div>
            <h4 className="font-bold text-lg mb-4">Experiences</h4>
            <ul className="space-y-3">
              {experiences.map((experience, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors duration-200 text-sm"
                  >
                    {experience}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hotels */}
          <div>
            <h4 className="font-bold text-lg mb-4">Hotels & Stays</h4>
            <ul className="space-y-3">
              {hotels.map((hotel, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors duration-200 text-sm"
                  >
                    {hotel}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-secondary-foreground/20" />

        {/* Contact & Social */}
        <div className="py-8 flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4" />
              <span>+91 674-123-4567</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4" />
              <span>info@odishatourism.ai</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4" />
              <span>Bhubaneswar, Odisha, India</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="hover:bg-secondary-foreground/10">
              <Facebook className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-secondary-foreground/10">
              <Twitter className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-secondary-foreground/10">
              <Instagram className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-secondary-foreground/10">
              <Youtube className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <Separator className="bg-secondary-foreground/20" />

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col lg:flex-row justify-between items-center gap-4 text-sm text-secondary-foreground/80">
          <div className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-destructive fill-current" />
            <span>for Odisha Tourism | © 2024 Smart Tourism Platform</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-secondary-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-secondary-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-secondary-foreground transition-colors">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;