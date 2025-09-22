import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Navigation, 
  Search, 
  Info, 
  Hotel, 
  Camera,
  AlertCircle
} from "lucide-react";

// For demonstration purposes - in production, this would use actual Mapbox
const InteractiveMap = () => {
  const [showApiKeyInput, setShowApiKeyInput] = useState(true);
  const [apiKey, setApiKey] = useState("");
  const [selectedDestination, setSelectedDestination] = useState(null);

  const destinations = [
    {
      id: 1,
      name: "Jagannath Temple",
      location: "Puri",
      coordinates: [85.8315, 19.8048],
      type: "Temple",
      crowdLevel: "High",
      weather: "25°C",
      hotels: 45,
      description: "Sacred Char Dham pilgrimage site"
    },
    {
      id: 2,
      name: "Konark Sun Temple",
      location: "Konark",
      coordinates: [86.0943, 19.8877],
      type: "Heritage",
      crowdLevel: "Medium",
      weather: "24°C",
      hotels: 23,
      description: "UNESCO World Heritage site"
    },
    {
      id: 3,
      name: "Chilika Lake",
      location: "Satapada",
      coordinates: [85.4211, 19.7216],
      type: "Nature",
      crowdLevel: "Low",
      weather: "26°C",
      hotels: 18,
      description: "Asia's largest brackish water lagoon"
    },
    {
      id: 4,
      name: "Lingaraj Temple",
      location: "Bhubaneswar",
      coordinates: [85.8315, 20.2454],
      type: "Temple",
      crowdLevel: "Medium",
      weather: "23°C",
      hotels: 62,
      description: "Finest example of Kalinga architecture"
    }
  ];

  const handleApiKeySubmit = () => {
    if (apiKey.trim()) {
      setShowApiKeyInput(false);
      // Initialize actual Mapbox here
      console.log("Initializing map with API key:", apiKey);
    }
  };

  const getCrowdColor = (level) => {
    switch (level) {
      case 'Low': return 'text-green-500';
      case 'Medium': return 'text-yellow-500';
      case 'High': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-primary text-primary">
            <MapPin className="w-4 h-4 mr-2" />
            Interactive Experience
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Smart Tourism Map
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real-time insights, crowd levels, weather updates, and AI-powered route optimization
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Section */}
          <div className="lg:col-span-2">
            <Card className="h-[600px]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-primary" />
                  Live Odisha Map
                </CardTitle>
              </CardHeader>
              <CardContent className="h-full">
                {showApiKeyInput ? (
                  <div className="flex flex-col items-center justify-center h-full bg-muted/30 rounded-lg">
                    <div className="text-center max-w-md">
                      <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">Mapbox Integration</h3>
                      <p className="text-sm text-muted-foreground mb-6">
                        To display the interactive map with real-time data, please enter your Mapbox public token.
                        You can get one free at <span className="text-primary">mapbox.com</span>
                      </p>
                      <div className="flex gap-2 mb-4">
                        <Input
                          placeholder="Enter your Mapbox public token"
                          value={apiKey}
                          onChange={(e) => setApiKey(e.target.value)}
                          className="flex-1"
                        />
                        <Button onClick={handleApiKeySubmit} variant="hero">
                          Load Map
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        For demo purposes, you can explore destinations using the sidebar →
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="h-full bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h3 className="text-xl font-bold mb-2">Interactive Map Loading...</h3>
                      <p className="text-muted-foreground">Real-time Odisha destinations with live data</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Destinations Sidebar */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Live Destinations</CardTitle>
                <div className="flex gap-2">
                  <Input placeholder="Search destinations..." className="flex-1" />
                  <Button variant="outline" size="icon">
                    <Search className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {destinations.map((dest) => (
                  <Card 
                    key={dest.id} 
                    className={`cursor-pointer transition-all duration-200 hover:shadow-cultural ${
                      selectedDestination?.id === dest.id ? 'ring-2 ring-primary shadow-temple' : ''
                    }`}
                    onClick={() => setSelectedDestination(dest)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-sm">{dest.name}</h4>
                          <p className="text-xs text-muted-foreground">{dest.location}</p>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {dest.type}
                        </Badge>
                      </div>
                      
                      <p className="text-xs text-muted-foreground mb-3">{dest.description}</p>
                      
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="flex items-center gap-1">
                          <div className={`w-2 h-2 rounded-full ${getCrowdColor(dest.crowdLevel).replace('text-', 'bg-')}`} />
                          <span>{dest.crowdLevel} crowd</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span>🌡️ {dest.weather}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Hotel className="w-3 h-3" />
                          <span>{dest.hotels} hotels</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Camera className="w-3 h-3" />
                          <span>Live cams</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>

            {/* Live Statistics */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Live Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Active Travelers</span>
                    <span className="font-bold text-primary">1,247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Live Events</span>
                    <span className="font-bold text-accent">3</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Best Weather</span>
                    <span className="font-bold text-green-500">Chilika Lake</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Least Crowded</span>
                    <span className="font-bold text-blue-500">Dhauli Pagoda</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="space-y-2">
              <Button variant="cultural" className="w-full">
                <Navigation className="w-4 h-4 mr-2" />
                Get Directions
              </Button>
              <Button variant="temple" className="w-full">
                <Hotel className="w-4 h-4 mr-2" />
                Find Hotels
              </Button>
            </div>
          </div>
        </div>

        {/* Selected Destination Details */}
        {selectedDestination && (
          <Card className="mt-8 bg-gradient-cultural text-accent-foreground">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{selectedDestination.name}</h3>
                  <p className="text-accent-foreground/80 mb-4">{selectedDestination.description}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {selectedDestination.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <span className={`w-2 h-2 rounded-full ${getCrowdColor(selectedDestination.crowdLevel).replace('text-', 'bg-')}`} />
                      {selectedDestination.crowdLevel} crowd level
                    </div>
                    <div>🌡️ {selectedDestination.weather}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="hero" size="sm">
                    <Info className="w-4 h-4 mr-2" />
                    Details
                  </Button>
                  <Button variant="temple" size="sm">
                    <Hotel className="w-4 h-4 mr-2" />
                    Hotels ({selectedDestination.hotels})
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
};

export default InteractiveMap;