import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, ChefHat, Utensils } from "lucide-react";

const Recipes = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-primary mb-6">
            Uses & Recipes
          </h1>
          <p className="font-inter text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the endless culinary possibilities with jaggery - from traditional 
            sweets to modern healthy treats and everyday applications.
          </p>
        </div>

        {/* Traditional Uses */}
        <section className="mb-20 animate-scale-in">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            Traditional Applications
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center shadow-warm hover:shadow-golden transition-smooth border-0 bg-card">
              <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                <ChefHat className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-playfair text-lg font-semibold text-primary mb-2">
                Traditional Sweets
              </h3>
              <p className="font-inter text-sm text-muted-foreground">
                Laddus, halwas, and festive treats made with pure jaggery
              </p>
            </Card>

            <Card className="p-6 text-center shadow-warm hover:shadow-golden transition-smooth border-0 bg-card">
              <div className="w-16 h-16 bg-gradient-golden rounded-full flex items-center justify-center mx-auto mb-4">
                <Utensils className="h-8 w-8 text-secondary-foreground" />
              </div>
              <h3 className="font-playfair text-lg font-semibold text-primary mb-2">
                Beverages
              </h3>
              <p className="font-inter text-sm text-muted-foreground">
                Tea, coffee, and traditional drinks sweetened naturally
              </p>
            </Card>

            <Card className="p-6 text-center shadow-warm hover:shadow-golden transition-smooth border-0 bg-card">
              <div className="w-16 h-16 bg-gradient-nature rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-playfair text-lg font-semibold text-primary mb-2">
                Ceremonies
              </h3>
              <p className="font-inter text-sm text-muted-foreground">
                Religious offerings and ceremonial preparations
              </p>
            </Card>

            <Card className="p-6 text-center shadow-warm hover:shadow-golden transition-smooth border-0 bg-card">
              <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-playfair text-lg font-semibold text-primary mb-2">
                Daily Cooking
              </h3>
              <p className="font-inter text-sm text-muted-foreground">
                Everyday meals and healthy cooking applications
              </p>
            </Card>
          </div>
        </section>

        {/* Recipe Categories */}
        <section className="mb-20">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            Popular Recipes
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Traditional Sweets */}
            <Card className="p-8 shadow-warm border-0 bg-card animate-fade-in">
              <div className="bg-gradient-hero rounded-2xl p-6 mb-6 text-center">
                <h3 className="font-playfair text-2xl font-bold text-primary-foreground mb-2">
                  Traditional Sweets
                </h3>
                <Badge className="bg-secondary text-secondary-foreground">
                  Festival Favorites
                </Badge>
              </div>

              <div className="space-y-6">
                <div className="border-l-4 border-secondary pl-4">
                  <h4 className="font-inter font-semibold text-primary mb-2">
                    Jaggery Laddu
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" /> 30 mins
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" /> 4-6
                    </span>
                  </div>
                  <p className="font-inter text-sm text-muted-foreground">
                    Classic round sweets made with roasted flour, ghee, and jaggery. 
                    Perfect for festivals and special occasions.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h4 className="font-inter font-semibold text-primary mb-2">
                    Til Gur Chikki
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" /> 20 mins
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" /> 6-8
                    </span>
                  </div>
                  <p className="font-inter text-sm text-muted-foreground">
                    Crunchy sesame and jaggery brittle, a winter favorite 
                    packed with energy and nutrition.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h4 className="font-inter font-semibold text-primary mb-2">
                    Gajar Halwa
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" /> 45 mins
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" /> 4-6
                    </span>
                  </div>
                  <p className="font-inter text-sm text-muted-foreground">
                    Rich carrot pudding sweetened with jaggery, flavored 
                    with cardamom and garnished with nuts.
                  </p>
                </div>
              </div>
            </Card>

            {/* Modern Healthy Treats */}
            <Card className="p-8 shadow-warm border-0 bg-card animate-fade-in">
              <div className="bg-gradient-nature rounded-2xl p-6 mb-6 text-center">
                <h3 className="font-playfair text-2xl font-bold text-white mb-2">
                  Healthy Treats
                </h3>
                <Badge className="bg-primary text-primary-foreground">
                  Guilt-Free
                </Badge>
              </div>

              <div className="space-y-6">
                <div className="border-l-4 border-nature-green pl-4">
                  <h4 className="font-inter font-semibold text-primary mb-2">
                    Energy Balls
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" /> 15 mins
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" /> 3-4
                    </span>
                  </div>
                  <p className="font-inter text-sm text-muted-foreground">
                    No-bake energy balls with dates, nuts, seeds, and jaggery. 
                    Perfect pre-workout snack.
                  </p>
                </div>

                <div className="border-l-4 border-nature-green pl-4">
                  <h4 className="font-inter font-semibold text-primary mb-2">
                    Jaggery Cookies
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" /> 25 mins
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" /> 4-6
                    </span>
                  </div>
                  <p className="font-inter text-sm text-muted-foreground">
                    Wholesome oat cookies sweetened with jaggery instead 
                    of refined sugar. Kid-friendly and nutritious.
                  </p>
                </div>

                <div className="border-l-4 border-nature-green pl-4">
                  <h4 className="font-inter font-semibold text-primary mb-2">
                    Banana Jaggery Bread
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" /> 60 mins
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" /> 8-10
                    </span>
                  </div>
                  <p className="font-inter text-sm text-muted-foreground">
                    Moist banana bread using jaggery for natural sweetness 
                    and added nutritional value.
                  </p>
                </div>
              </div>
            </Card>

            {/* Beverages */}
            <Card className="p-8 shadow-warm border-0 bg-card animate-fade-in">
              <div className="bg-gradient-golden rounded-2xl p-6 mb-6 text-center">
                <h3 className="font-playfair text-2xl font-bold text-secondary-foreground mb-2">
                  Beverages
                </h3>
                <Badge className="bg-nature-green text-white">
                  Refreshing
                </Badge>
              </div>

              <div className="space-y-6">
                <div className="border-l-4 border-secondary pl-4">
                  <h4 className="font-inter font-semibold text-primary mb-2">
                    Jaggery Tea (Gur Chai)
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" /> 10 mins
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" /> 2-3
                    </span>
                  </div>
                  <p className="font-inter text-sm text-muted-foreground">
                    Traditional spiced tea sweetened with jaggery instead 
                    of sugar for a richer, more complex flavor.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h4 className="font-inter font-semibold text-primary mb-2">
                    Golden Milk Latte
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" /> 8 mins
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" /> 1-2
                    </span>
                  </div>
                  <p className="font-inter text-sm text-muted-foreground">
                    Turmeric milk with jaggery, perfect for immunity 
                    and relaxation before bedtime.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h4 className="font-inter font-semibold text-primary mb-2">
                    Lemonade with Jaggery
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" /> 5 mins
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" /> 2-3
                    </span>
                  </div>
                  <p className="font-inter text-sm text-muted-foreground">
                    Refreshing summer drink with fresh lemon juice and 
                    jaggery for natural electrolyte replenishment.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Cooking Tips */}
        <section className="animate-scale-in">
          <div className="bg-gradient-warm rounded-3xl p-8 md:p-12 shadow-warm">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-primary mb-8 text-center">
              Cooking Tips & Substitutions
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-playfair text-2xl font-semibold text-primary mb-6">
                  Substitution Guide
                </h3>
                <div className="space-y-4">
                  <div className="bg-card rounded-lg p-4 shadow-golden">
                    <h4 className="font-inter font-semibold text-primary mb-2">
                      Replace White Sugar
                    </h4>
                    <p className="font-inter text-sm text-muted-foreground">
                      Use 3/4 cup jaggery for every 1 cup of white sugar. 
                      Reduce liquid ingredients slightly.
                    </p>
                  </div>
                  
                  <div className="bg-card rounded-lg p-4 shadow-golden">
                    <h4 className="font-inter font-semibold text-primary mb-2">
                      Replace Brown Sugar
                    </h4>
                    <p className="font-inter text-sm text-muted-foreground">
                      Use equal amounts of jaggery. The flavor will be 
                      richer and more complex.
                    </p>
                  </div>
                  
                  <div className="bg-card rounded-lg p-4 shadow-golden">
                    <h4 className="font-inter font-semibold text-primary mb-2">
                      Replace Honey/Maple Syrup
                    </h4>
                    <p className="font-inter text-sm text-muted-foreground">
                      Use liquid jaggery in equal amounts, or dissolve 
                      solid jaggery in minimal water.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-playfair text-2xl font-semibold text-primary mb-6">
                  Pro Tips
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-inter font-semibold text-primary mb-1">
                        Melting Technique
                      </h4>
                      <p className="font-inter text-sm text-muted-foreground">
                        Grate or chop jaggery for faster melting. Add a few drops 
                        of water if needed.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-inter font-semibold text-primary mb-1">
                        Storage After Cooking
                      </h4>
                      <p className="font-inter text-sm text-muted-foreground">
                        Jaggery-based sweets stay moist longer due to its 
                        hygroscopic nature.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-inter font-semibold text-primary mb-1">
                        Flavor Pairing
                      </h4>
                      <p className="font-inter text-sm text-muted-foreground">
                        Pairs excellently with cardamom, ginger, sesame, 
                        coconut, and nuts.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-inter font-semibold text-primary mb-1">
                        Heat Sensitivity
                      </h4>
                      <p className="font-inter text-sm text-muted-foreground">
                        Avoid high heat as it can make jaggery bitter. 
                        Use medium-low heat for best results.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Recipes;