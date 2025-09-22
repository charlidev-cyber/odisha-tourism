import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Calendar, MapPin, Users } from "lucide-react";
import heroImage from "@/assets/odisha-hero.jpg";

const HeroSection = () => {
  const [aiSuggestion, setAiSuggestion] = useState("");

  const handleAIRecommendation = () => {
    const suggestions = [
      "Perfect time for Jagannath Rath Yatra experience!",
      "Sunrise at Konark Sun Temple - magical moments await",
      "Chilika Lake dolphin watching season is active",
      "Traditional Odissi dance performance this weekend"
    ];
    setAiSuggestion(suggestions[Math.floor(Math.random() * suggestions.length)]);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Hero Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground">
        <Badge variant="secondary" className="mb-6 bg-primary-glow/20 text-primary-foreground border-primary-glow/30">
          <Sparkles className="w-4 h-4 mr-2" />
          AI-Powered Cultural Discovery
        </Badge>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Discover the
          <span className="block bg-gradient-temple bg-clip-text text-transparent">
            Soul of Odisha
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90 leading-relaxed">
          Experience India's best-kept secret through AI-curated cultural journeys, 
          authentic local connections, and sustainable tourism practices
        </p>

        {/* AI Recommendation Card */}
        {aiSuggestion && (
          <Card className="mb-8 p-4 bg-card/90 backdrop-blur-sm border-primary-glow/30 shadow-temple max-w-md mx-auto">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-sm font-medium text-card-foreground">{aiSuggestion}</p>
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            variant="hero" 
            size="lg"
            onClick={handleAIRecommendation}
            className="shadow-temple hover:shadow-cultural transition-all duration-300"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Get AI Recommendations
          </Button>
          <Button 
            variant="temple" 
            size="lg"
            className="shadow-elegant hover:shadow-temple transition-all duration-300"
          >
            <Calendar className="w-5 h-5 mr-2" />
            Explore Cultural Events
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-temple-gold mb-2">500+</div>
            <div className="text-sm opacity-80">Cultural Experiences</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-temple-gold mb-2">50+</div>
            <div className="text-sm opacity-80">Local Communities</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-temple-gold mb-2">24/7</div>
            <div className="text-sm opacity-80">AI Travel Assistant</div>
          </div>
        </div>
      </div>

      {/* Floating Cultural Elements */}
      <div className="absolute bottom-8 left-8 hidden lg:block">
        <Card className="p-4 bg-card/80 backdrop-blur-sm border-primary-glow/20">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-primary" />
            <div>
              <div className="font-semibold text-sm">Live from Puri</div>
              <div className="text-xs text-muted-foreground">Jagannath Temple</div>
            </div>
          </div>
        </Card>
      </div>

      <div className="absolute bottom-8 right-8 hidden lg:block">
        <Card className="p-4 bg-card/80 backdrop-blur-sm border-accent/20">
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-accent" />
            <div>
              <div className="font-semibold text-sm">1,247 travelers</div>
              <div className="text-xs text-muted-foreground">exploring today</div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default HeroSection;