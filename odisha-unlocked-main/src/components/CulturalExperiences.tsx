import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, Users, Heart } from "lucide-react";
import odissiDance from "@/assets/odissi-dance.jpg";
import konarkTemple from "@/assets/konark-temple.jpg";

const experiences = [
  {
    id: 1,
    title: "Odissi Dance Immersion",
    description: "Learn the classical dance form with renowned gurus in traditional settings",
    image: odissiDance,
    duration: "3 hours",
    participants: "8-12",
    rating: 4.9,
    price: "₹2,500",
    category: "Cultural Arts",
    highlights: ["Traditional costume included", "Temple visit", "Certificate"],
    availability: "Daily 6:00 AM"
  },
  {
    id: 2,
    title: "Konark Heritage Walk",
    description: "Sunrise photography and architectural storytelling at the Sun Temple",
    image: konarkTemple,
    duration: "4 hours",
    participants: "6-15",
    rating: 4.8,
    price: "₹1,800",
    category: "Heritage",
    highlights: ["Golden hour photography", "ASI certified guide", "Breakfast"],
    availability: "Daily 5:30 AM"
  },
  {
    id: 3,
    title: "Artisan Village Experience",
    description: "Create Pattachitra paintings with master artists in Raghurajpur",
    image: "/api/placeholder/400/300",
    duration: "6 hours",
    participants: "4-8",
    rating: 4.9,
    price: "₹3,200",
    category: "Crafts",
    highlights: ["Take home your artwork", "Traditional lunch", "Artist interaction"],
    availability: "Tue, Thu, Sat"
  }
];

const CulturalExperiences = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary text-primary">
            Authentic Experiences
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Immerse in Living Culture
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Connect with local artisans, learn traditional crafts, and experience 
            the authentic spirit of Odisha through our curated cultural programs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((experience) => (
            <Card key={experience.id} className="group hover:shadow-cultural transition-all duration-300 overflow-hidden">
              <div className="relative">
                <img 
                  src={experience.image} 
                  alt={experience.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge 
                  className="absolute top-4 left-4 bg-primary text-primary-foreground"
                >
                  {experience.category}
                </Badge>
                <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm rounded-full p-2">
                  <Heart className="w-4 h-4 text-muted-foreground hover:text-destructive cursor-pointer transition-colors" />
                </div>
              </div>
              
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-xl font-bold leading-tight">
                    {experience.title}
                  </CardTitle>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 fill-temple-gold text-temple-gold" />
                    <span className="font-semibold">{experience.rating}</span>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {experience.description}
                </p>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {experience.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {experience.participants}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-xs text-muted-foreground mb-2">What's included:</div>
                  <div className="flex flex-wrap gap-1">
                    {experience.highlights.map((highlight, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-primary">{experience.price}</div>
                    <div className="text-xs text-muted-foreground">per person</div>
                  </div>
                  <Button variant="cultural" className="shadow-elegant hover:shadow-temple">
                    Book Experience
                  </Button>
                </div>

                <div className="mt-3 pt-3 border-t border-border">
                  <div className="text-xs text-muted-foreground">
                    Available: {experience.availability}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="ocean" size="lg" className="shadow-cultural hover:shadow-temple">
            Explore All Experiences
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CulturalExperiences;