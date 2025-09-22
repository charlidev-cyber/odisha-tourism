import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Brain, TrendingUp, Zap, Calendar, MapPin, Thermometer, Users } from "lucide-react";

const SmartRecommendations = () => {
  const [preferences, setPreferences] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const liveData = {
    weather: "Perfect 24°C",
    crowdLevel: "Low",
    bestTime: "Golden Hour",
    activeEvents: 3
  };

  const aiInsights = [
    {
      icon: Brain,
      title: "Cultural Pattern Analysis",
      insight: "Visitors who enjoy temple architecture also love traditional dance performances",
      confidence: "94%"
    },
    {
      icon: TrendingUp,
      title: "Seasonal Trends",
      insight: "Chilika Lake dolphin sightings increase by 40% during winter months",
      confidence: "87%"
    },
    {
      icon: Zap,
      title: "Real-time Optimization",
      insight: "Visit Jagannath Temple now - 60% fewer crowds than usual",
      confidence: "Real-time"
    }
  ];

  const handleGetRecommendations = () => {
    setIsLoading(true);
    setTimeout(() => {
      setRecommendations([
        {
          title: "Konark at Sunrise",
          reason: "Perfect weather conditions and minimal crowds",
          timing: "Next 2 hours",
          confidence: "96%"
        },
        {
          title: "Odissi Dance Workshop",
          reason: "Based on your interest in cultural arts",
          timing: "This evening",
          confidence: "89%"
        },
        {
          title: "Chilika Lake Eco-tour",
          reason: "Optimal dolphin sighting conditions",
          timing: "Tomorrow morning",
          confidence: "92%"
        }
      ]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <section className="py-20 px-4 bg-gradient-ocean text-secondary-foreground">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-primary-glow/20 text-secondary-foreground border-primary-glow/30">
            <Brain className="w-4 h-4 mr-2" />
            AI-Powered Intelligence
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Smart Tourism Revolution
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto leading-relaxed">
            Our AI analyzes weather, crowds, events, and your preferences to create 
            the perfect Odisha experience in real-time
          </p>
        </div>

        {/* Live Data Dashboard */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Card className="bg-card/90 backdrop-blur-sm border-primary-glow/20">
            <CardContent className="p-4 text-center">
              <Thermometer className="w-6 h-6 mx-auto mb-2 text-primary" />
              <div className="font-bold text-lg">{liveData.weather}</div>
              <div className="text-xs text-muted-foreground">Current Weather</div>
            </CardContent>
          </Card>
          <Card className="bg-card/90 backdrop-blur-sm border-primary-glow/20">
            <CardContent className="p-4 text-center">
              <Users className="w-6 h-6 mx-auto mb-2 text-accent" />
              <div className="font-bold text-lg">{liveData.crowdLevel}</div>
              <div className="text-xs text-muted-foreground">Crowd Level</div>
            </CardContent>
          </Card>
          <Card className="bg-card/90 backdrop-blur-sm border-primary-glow/20">
            <CardContent className="p-4 text-center">
              <Calendar className="w-6 h-6 mx-auto mb-2 text-temple-gold" />
              <div className="font-bold text-lg">{liveData.activeEvents}</div>
              <div className="text-xs text-muted-foreground">Active Events</div>
            </CardContent>
          </Card>
          <Card className="bg-card/90 backdrop-blur-sm border-primary-glow/20">
            <CardContent className="p-4 text-center">
              <MapPin className="w-6 h-6 mx-auto mb-2 text-sunset-orange" />
              <div className="font-bold text-lg">{liveData.bestTime}</div>
              <div className="text-xs text-muted-foreground">Best Time</div>
            </CardContent>
          </Card>
        </div>

        {/* AI Recommendation Engine */}
        <Card className="mb-12 bg-card/95 backdrop-blur-sm border-primary-glow/30">
          <CardHeader>
            <CardTitle className="text-2xl text-center flex items-center justify-center gap-2">
              <Brain className="w-6 h-6 text-primary" />
              AI Travel Assistant
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex gap-4">
              <Input 
                placeholder="Tell me what you love... (temples, dance, nature, food)"
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                className="flex-1"
              />
              <Button 
                onClick={handleGetRecommendations}
                disabled={isLoading}
                variant="hero"
                className="shadow-temple"
              >
                {isLoading ? "Analyzing..." : "Get AI Recommendations"}
              </Button>
            </div>

            {recommendations.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Your Personalized Recommendations:</h3>
                {recommendations.map((rec, index) => (
                  <Card key={index} className="bg-muted/50">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-semibold">{rec.title}</h4>
                          <p className="text-sm text-muted-foreground">{rec.reason}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs">
                            <span className="text-primary">⏰ {rec.timing}</span>
                            <span className="text-accent">🎯 {rec.confidence} match</span>
                          </div>
                        </div>
                        <Button size="sm" variant="temple">Book Now</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* AI Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {aiInsights.map((insight, index) => (
            <Card key={index} className="bg-card/90 backdrop-blur-sm border-primary-glow/20 hover:shadow-cultural transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <insight.icon className="w-5 h-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{insight.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                  {insight.insight}
                </p>
                <Badge variant="secondary" className="text-xs">
                  {insight.confidence} Confidence
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SmartRecommendations;