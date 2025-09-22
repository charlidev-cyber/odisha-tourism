import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Clock, 
  Star, 
  Camera, 
  Sunrise,
  Waves,
  TreePine,
  Building2,
  Mountain,
  Compass
} from "lucide-react";

const destinations = [
  {
    id: 1,
    name: "Jagannath Temple, Puri",
    category: "Sacred Temple",
    description: "One of the four sacred Char Dham pilgrimage sites, home to Lord Jagannath",
    image: "/api/placeholder/600/400",
    rating: 4.9,
    visitors: "2M+ annually",
    bestTime: "Oct-Mar",
    duration: "4-6 hours",
    highlights: ["Rath Yatra Festival", "Sacred Kitchen", "Beach Proximity"],
    distance: "60 km from Bhubaneswar",
    icon: Building2,
    color: "text-orange-500"
  },
  {
    id: 2,
    name: "Konark Sun Temple",
    category: "UNESCO Heritage",
    description: "13th-century architectural marvel dedicated to the Sun God, shaped like a giant chariot",
    image: "/api/placeholder/600/400",
    rating: 4.8,
    visitors: "1.5M+ annually",
    bestTime: "Oct-Mar",
    duration: "3-4 hours",
    highlights: ["Stone Carvings", "Sunrise View", "Archaeological Museum"],
    distance: "65 km from Bhubaneswar",
    icon: Sunrise,
    color: "text-yellow-500"
  },
  {
    id: 3,
    name: "Chilika Lake",
    category: "Natural Wonder",
    description: "Asia's largest brackish water lagoon, famous for dolphins and migratory birds",
    image: "/api/placeholder/600/400",
    rating: 4.7,
    visitors: "800K+ annually",
    bestTime: "Nov-Feb",
    duration: "Full day",
    highlights: ["Dolphin Watching", "Bird Sanctuary", "Island Hopping"],
    distance: "100 km from Bhubaneswar",
    icon: Waves,
    color: "text-blue-500"
  },
  {
    id: 4,
    name: "Lingaraj Temple",
    category: "Ancient Temple",
    description: "11th-century temple dedicated to Lord Shiva, finest example of Kalinga architecture",
    image: "/api/placeholder/600/400",
    rating: 4.8,
    visitors: "1M+ annually",
    bestTime: "Year-round",
    duration: "2-3 hours",
    highlights: ["Kalinga Architecture", "Mahashivratri Festival", "Temple Complex"],
    distance: "In Bhubaneswar",
    icon: Building2,
    color: "text-purple-500"
  },
  {
    id: 5,
    name: "Dhauli Peace Pagoda",
    category: "Historical Site",
    description: "Site of Kalinga War, where Emperor Ashoka embraced Buddhism",
    image: "/api/placeholder/600/400",
    rating: 4.6,
    visitors: "500K+ annually",
    bestTime: "Oct-Mar",
    duration: "2-3 hours",
    highlights: ["Peace Pagoda", "Rock Edicts", "Sunset Views"],
    distance: "8 km from Bhubaneswar",
    icon: Mountain,
    color: "text-green-500"
  },
  {
    id: 6,
    name: "Simlipal National Park",
    category: "Wildlife Sanctuary",
    description: "Tiger reserve with waterfalls, tribal culture, and rich biodiversity",
    image: "/api/placeholder/600/400",
    rating: 4.5,
    visitors: "200K+ annually",
    bestTime: "Nov-Jun",
    duration: "2-3 days",
    highlights: ["Tiger Safari", "Waterfalls", "Tribal Villages"],
    distance: "270 km from Bhubaneswar",
    icon: TreePine,
    color: "text-green-600"
  }
];

const TouristDestinations = () => {
  return (
    <section id="destinations" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary text-primary">
            <Compass className="w-4 h-4 mr-2" />
            Incredible Destinations
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Explore Odisha's Treasures
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From ancient temples and UNESCO heritage sites to pristine beaches and wildlife sanctuaries - 
            discover the soul of India's best-kept secret
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <Card key={destination.id} className="group overflow-hidden hover:shadow-temple transition-all duration-300">
              <div className="relative">
                <img 
                  src={destination.image} 
                  alt={destination.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                  {destination.category}
                </Badge>
                <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg px-2 py-1">
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-3 h-3 fill-temple-gold text-temple-gold" />
                    <span className="font-semibold">{destination.rating}</span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <destination.icon className={`w-6 h-6 ${destination.color} bg-card/90 p-1 rounded-lg backdrop-blur-sm`} />
                </div>
              </div>

              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold leading-tight">
                  {destination.name}
                </CardTitle>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {destination.description}
                </p>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Quick Info */}
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>{destination.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span>{destination.distance}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Camera className="w-4 h-4 text-muted-foreground" />
                    <span>{destination.visitors}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sunrise className="w-4 h-4 text-muted-foreground" />
                    <span>{destination.bestTime}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-4">
                  <div className="text-xs text-muted-foreground mb-2">Must Experience:</div>
                  <div className="flex flex-wrap gap-2">
                    {destination.highlights.map((highlight, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button variant="cultural" className="flex-1 shadow-elegant hover:shadow-temple">
                    Explore
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Find Hotels
                  </Button>
                </div>

                {/* Additional Info */}
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>AI-guided tours available</span>
                    <span>Cultural immersion programs</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Interactive Map Section */}
        <div className="mt-16">
          <Card className="p-8 bg-gradient-cultural text-accent-foreground">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">Interactive Odisha Map</h3>
              <p className="text-accent-foreground/80 mb-6 max-w-2xl mx-auto">
                Explore destinations, check real-time crowd levels, weather conditions, 
                and get AI-powered route recommendations
              </p>
              <Button variant="hero" size="lg" className="shadow-temple">
                <MapPin className="w-5 h-5 mr-2" />
                Open Interactive Map
              </Button>
            </div>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Button variant="ocean" size="lg" className="shadow-cultural hover:shadow-temple">
            Discover All Destinations
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TouristDestinations;