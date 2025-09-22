import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  MapPin, 
  Calendar, 
  User, 
  Menu, 
  X, 
  Heart,
  Bell,
  Globe
} from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navItems = [
    { label: "Destinations", href: "#destinations" },
    { label: "Hotels", href: "#hotels" },
    { label: "Experiences", href: "#experiences" },
    { label: "Cultural Events", href: "#events" },
    { label: "AI Assistant", href: "#ai" }
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-elegant">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-hero rounded-xl flex items-center justify-center shadow-temple">
              <Globe className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-temple bg-clip-text text-transparent">
                Odisha
              </h1>
              <p className="text-xs text-muted-foreground">Smart Tourism</p>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center gap-4 flex-1 max-w-2xl mx-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search destinations, hotels, experiences..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 h-12 rounded-xl border-primary/20 focus:border-primary"
              />
            </div>
            <Button variant="hero" size="lg" className="h-12 px-6 rounded-xl">
              <MapPin className="w-4 h-4 mr-2" />
              Explore
            </Button>
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Heart className="w-5 h-5" />
              <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 text-xs bg-destructive">
                3
              </Badge>
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 text-xs bg-primary">
                2
              </Badge>
            </Button>
            <Button variant="temple" size="lg" className="hidden md:flex">
              <User className="w-4 h-4 mr-2" />
              Sign In
            </Button>
            
            {/* Mobile Menu Toggle */}
            <Button 
              variant="ghost" 
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex items-center justify-between pb-4">
          <div className="flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200 relative group"
              >
                {item.label}
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
          
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="border-accent text-accent">
              <Calendar className="w-3 h-3 mr-1" />
              Festival Season
            </Badge>
            <Badge variant="secondary" className="bg-primary-glow/20 text-primary">
              AI Powered
            </Badge>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            {/* Mobile Search */}
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search destinations, hotels..."
                  className="pl-10 pr-4 h-12 rounded-xl"
                />
              </div>
            </div>
            
            {/* Mobile Navigation */}
            <nav className="space-y-2 mb-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block py-3 px-4 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-muted/50 rounded-lg transition-all duration-200"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            
            {/* Mobile Actions */}
            <div className="flex gap-3">
              <Button variant="temple" className="flex-1">
                <User className="w-4 h-4 mr-2" />
                Sign In
              </Button>
              <Button variant="hero" className="flex-1">
                <MapPin className="w-4 h-4 mr-2" />
                Explore
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;