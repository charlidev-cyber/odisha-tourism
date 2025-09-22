import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  MapPin, 
  Calendar, 
  Users, 
  Star, 
  Wifi, 
  Car, 
  Utensils,
  Waves,
  TreePine,
  Building,
  Filter
} from "lucide-react";
import puriHotel from "@/assets/puri-hotel.jpg";
import bhubaneswarHotel from "@/assets/bhubaneswar-hotel.jpg";
import chilikaResort from "@/assets/chilika-resort.jpg";

const hotels = [
  {
    id: 1,
    name: "The Crown Puri",
    location: "Puri Beach, 200m from Jagannath Temple",
    image: puriHotel,
    rating: 4.8,
    reviews: 1247,
    price: 4500,
    originalPrice: 6000,
    type: "Beach Resort",
    amenities: ["Free WiFi", "Pool", "Restaurant", "Parking"],
    highlights: ["Sea View", "Temple Proximity", "Cultural Programs"],
    description: "Luxury beachfront resort with traditional Odisha architecture and modern amenities"
  },
  {
    id: 2,
    name: "Heritage Palace Bhubaneswar", 
    location: "Old Town, Near Lingaraj Temple",
    image: bhubaneswarHotel,
    rating: 4.7,
    reviews: 892,
    price: 3800,
    originalPrice: 5200,
    type: "Heritage Hotel",
    amenities: ["Free WiFi", "Spa", "Restaurant", "Cultural Tours"],
    highlights: ["Temple Architecture", "Cultural Immersion", "Heritage Experience"],
    description: "Experience royal Odisha hospitality in this converted palace near ancient temples"
  },
  {
    id: 3,
    name: "Chilika Eco Resort",
    location: "Chilika Lake, Satapada",
    image: chilikaResort,
    rating: 4.9,
    reviews: 634,
    price: 5200,
    originalPrice: 7000,
    type: "Eco Resort",
    amenities: ["Lake View", "Boat Rides", "Bird Watching", "Eco Tours"],
    highlights: ["Dolphin Spotting", "Sunset Views", "Nature Experience"],
    description: "Sustainable lakeside resort offering unique dolphin watching and bird sanctuary tours"
  }
];

const popularDestinations = [
  { name: "Puri", hotels: 45, icon: Waves, color: "text-blue-500" },
  { name: "Bhubaneswar", hotels: 62, icon: Building, color: "text-orange-500" },
  { name: "Konark", hotels: 23, icon: Building, color: "text-yellow-500" },
  { name: "Chilika", hotels: 18, icon: TreePine, color: "text-green-500" }
];

const HotelSearch = () => {
  const [searchData, setSearchData] = useState({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: 2
  });

  const handleSearch = () => {
    console.log("Searching hotels...", searchData);
  };

  return (
    <section id="hotels" className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-primary text-primary">
            <Building className="w-4 h-4 mr-2" />
            Premium Accommodations
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Stay in Odisha's Finest Hotels
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From heritage palaces to beachfront resorts - find your perfect stay 
            with AI-powered recommendations and exclusive deals
          </p>
        </div>

        {/* Search Bar */}
        <Card className="mb-12 shadow-elegant">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="md:col-span-2">
                <label className="text-sm font-medium mb-2 block">Destination</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Where do you want to stay?"
                    value={searchData.destination}
                    onChange={(e) => setSearchData({...searchData, destination: e.target.value})}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block">Check-in</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="date"
                    value={searchData.checkIn}
                    onChange={(e) => setSearchData({...searchData, checkIn: e.target.value})}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block">Check-out</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="date"
                    value={searchData.checkOut}
                    onChange={(e) => setSearchData({...searchData, checkOut: e.target.value})}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-end">
                <Button 
                  variant="hero" 
                  size="lg" 
                  onClick={handleSearch}
                  className="h-12 shadow-temple hover:shadow-cultural"
                >
                  <Search className="w-4 h-4 mr-2" />
                  Search Hotels
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Popular Destinations Quick Access */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-6 text-center">Popular Destinations</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {popularDestinations.map((dest) => (
              <Card key={dest.name} className="cursor-pointer hover:shadow-cultural transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <dest.icon className={`w-8 h-8 mx-auto mb-3 ${dest.color} group-hover:scale-110 transition-transform`} />
                  <h4 className="font-bold text-lg mb-1">{dest.name}</h4>
                  <p className="text-sm text-muted-foreground">{dest.hotels} hotels available</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <span className="text-lg font-semibold">Featured Hotels</span>
            <Badge variant="secondary">{hotels.length} properties found</Badge>
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Filters
          </Button>
        </div>

        {/* Hotel Listings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {hotels.map((hotel) => (
            <Card key={hotel.id} className="group overflow-hidden hover:shadow-temple transition-all duration-300">
              <div className="relative">
                <img 
                  src={hotel.image} 
                  alt={hotel.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                  {hotel.type}
                </Badge>
                <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg px-2 py-1">
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-3 h-3 fill-temple-gold text-temple-gold" />
                    <span className="font-semibold">{hotel.rating}</span>
                    <span className="text-xs text-muted-foreground">({hotel.reviews})</span>
                  </div>
                </div>
              </div>

              <CardHeader className="pb-3">
                <CardTitle className="text-xl font-bold">{hotel.name}</CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {hotel.location}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {hotel.description}
                </p>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Amenities */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {hotel.amenities.slice(0, 4).map((amenity, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-4">
                  <div className="text-xs text-muted-foreground mb-2">Special Features:</div>
                  <div className="flex flex-wrap gap-2">
                    {hotel.highlights.map((highlight, index) => (
                      <Badge key={index} variant="outline" className="text-xs border-accent text-accent">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Pricing */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-primary">₹{hotel.price.toLocaleString()}</span>
                      <span className="text-sm text-muted-foreground line-through">₹{hotel.originalPrice.toLocaleString()}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">per night</div>
                  </div>
                  <Button variant="cultural" className="shadow-elegant hover:shadow-temple">
                    Book Now
                  </Button>
                </div>

                {/* Quick Actions */}
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Free cancellation until 24h</span>
                    <span>Instant confirmation</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="ocean" size="lg" className="shadow-cultural hover:shadow-temple">
            View All Hotels in Odisha
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HotelSearch;