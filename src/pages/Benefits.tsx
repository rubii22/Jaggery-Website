import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Shield, Zap, Sparkles, Brain, Bone } from "lucide-react";

const Benefits = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-primary mb-6">
            Health Benefits
          </h1>
          <p className="font-inter text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover why jaggery has been treasured for millennia as nature's perfect sweetener 
            with remarkable health benefits.
          </p>
        </div>

        {/* Nutritional Facts */}
        <section className="mb-20 animate-scale-in">
          <div className="bg-gradient-warm rounded-3xl p-8 md:p-12 shadow-warm">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-primary mb-8 text-center">
              Nutritional Powerhouse
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-gradient-hero rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <span className="font-playfair text-2xl font-bold text-primary-foreground">Fe</span>
                </div>
                <h3 className="font-inter font-semibold text-primary mb-2">Rich in Iron</h3>
                <p className="font-inter text-sm text-muted-foreground">
                  11mg per 100g - supports healthy blood formation
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-gradient-golden rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <span className="font-playfair text-2xl font-bold text-secondary-foreground">K</span>
                </div>
                <h3 className="font-inter font-semibold text-primary mb-2">Potassium Rich</h3>
                <p className="font-inter text-sm text-muted-foreground">
                  1056mg per 100g - essential for heart health
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-gradient-nature rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <span className="font-playfair text-xl font-bold text-white">Mg</span>
                </div>
                <h3 className="font-inter font-semibold text-primary mb-2">Magnesium</h3>
                <p className="font-inter text-sm text-muted-foreground">
                  70-90mg per 100g - supports muscle function
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-gradient-hero rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <span className="font-playfair text-xl font-bold text-primary-foreground">Ca</span>
                </div>
                <h3 className="font-inter font-semibold text-primary mb-2">Calcium</h3>
                <p className="font-inter text-sm text-muted-foreground">
                  40-50mg per 100g - strengthens bones
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Benefits */}
        <section className="mb-20">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            Amazing Health Benefits
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-8 shadow-warm hover:shadow-golden transition-smooth animate-fade-in border-0 bg-card">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center mr-4">
                  <Heart className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-primary">
                  Heart Health
                </h3>
              </div>
              <ul className="space-y-3 font-inter text-muted-foreground">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Rich in potassium for healthy blood pressure</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Antioxidants protect against heart disease</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Helps regulate cholesterol levels</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8 shadow-warm hover:shadow-golden transition-smooth animate-fade-in border-0 bg-card">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-nature rounded-lg flex items-center justify-center mr-4">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-primary">
                  Immunity Boost
                </h3>
              </div>
              <ul className="space-y-3 font-inter text-muted-foreground">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Rich in antioxidants and minerals</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Helps fight infections naturally</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Supports overall immune function</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8 shadow-warm hover:shadow-golden transition-smooth animate-fade-in border-0 bg-card">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-golden rounded-lg flex items-center justify-center mr-4">
                  <Zap className="h-6 w-6 text-secondary-foreground" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-primary">
                  Energy & Stamina
                </h3>
              </div>
              <ul className="space-y-3 font-inter text-muted-foreground">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Provides sustained energy release</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Iron content prevents fatigue</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Better than refined sugar for energy</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8 shadow-warm hover:shadow-golden transition-smooth animate-fade-in border-0 bg-card">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center mr-4">
                  <Sparkles className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-primary">
                  Digestive Health
                </h3>
              </div>
              <ul className="space-y-3 font-inter text-muted-foreground">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Aids in better digestion</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Cleanses the digestive system</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Prevents constipation naturally</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8 shadow-warm hover:shadow-golden transition-smooth animate-fade-in border-0 bg-card">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-nature rounded-lg flex items-center justify-center mr-4">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-primary">
                  Mental Wellness
                </h3>
              </div>
              <ul className="space-y-3 font-inter text-muted-foreground">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Releases endorphins for mood boost</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Helps reduce stress naturally</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Supports cognitive function</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8 shadow-warm hover:shadow-golden transition-smooth animate-fade-in border-0 bg-card">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-golden rounded-lg flex items-center justify-center mr-4">
                  <Bone className="h-6 w-6 text-secondary-foreground" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-primary">
                  Bone Strength
                </h3>
              </div>
              <ul className="space-y-3 font-inter text-muted-foreground">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Calcium content strengthens bones</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Prevents osteoporosis risk</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Supports joint health</span>
                </li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Comparison with Sugar */}
        <section className="animate-scale-in">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            Jaggery vs Refined Sugar
          </h2>
          <div className="bg-gradient-warm rounded-3xl p-8 md:p-12 shadow-warm">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-card rounded-2xl p-6 shadow-golden">
                <div className="flex items-center mb-6">
                  <Badge className="bg-gradient-hero text-primary-foreground font-semibold">
                    ✓ Jaggery
                  </Badge>
                </div>
                <ul className="space-y-3 font-inter text-muted-foreground">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-nature-green rounded-full mr-3" />
                    Unrefined and natural
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-nature-green rounded-full mr-3" />
                    Rich in minerals and vitamins
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-nature-green rounded-full mr-3" />
                    Contains antioxidants
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-nature-green rounded-full mr-3" />
                    Slower absorption rate
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-nature-green rounded-full mr-3" />
                    Complex, rich flavor
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-nature-green rounded-full mr-3" />
                    Aids digestion
                  </li>
                </ul>
              </div>

              <div className="bg-muted rounded-2xl p-6">
                <div className="flex items-center mb-6">
                  <Badge variant="secondary" className="font-semibold">
                    ✗ Refined Sugar
                  </Badge>
                </div>
                <ul className="space-y-3 font-inter text-muted-foreground">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-destructive rounded-full mr-3" />
                    Heavily processed and refined
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-destructive rounded-full mr-3" />
                    Stripped of all nutrients
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-destructive rounded-full mr-3" />
                    No antioxidants
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-destructive rounded-full mr-3" />
                    Rapid blood sugar spikes
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-destructive rounded-full mr-3" />
                    Plain sweet taste only
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-destructive rounded-full mr-3" />
                    May cause digestive issues
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Benefits;