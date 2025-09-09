import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import varietiesImage from "@/assets/jaggery-varieties.jpg";

const Varieties = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-primary mb-6">
            Varieties of Jaggery
          </h1>
          <p className="font-inter text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore the diverse forms and types of jaggery, each with unique characteristics, 
            flavors, and culinary applications.
          </p>
        </div>

        {/* Hero Image */}
        <section className="mb-20 animate-scale-in">
          <div className="relative rounded-3xl overflow-hidden shadow-warm">
            <img 
              src={varietiesImage} 
              alt="Various types of jaggery" 
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
            <div className="absolute bottom-8 left-8 text-primary-foreground">
              <h2 className="font-playfair text-3xl font-bold mb-2">
                Nature's Sweet Diversity
              </h2>
              <p className="font-inter text-lg opacity-90">
                From solid blocks to liquid gold
              </p>
            </div>
          </div>
        </section>

        {/* Main Varieties */}
        <section className="mb-20">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            Main Types of Jaggery
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="p-8 shadow-warm hover:shadow-golden transition-smooth animate-fade-in border-0 bg-card">
              <div className="bg-gradient-hero rounded-2xl p-6 mb-6 text-center">
                <h3 className="font-playfair text-2xl font-bold text-primary-foreground mb-2">
                  Solid Jaggery
                </h3>
                <Badge className="bg-secondary text-secondary-foreground">
                  Most Common
                </Badge>
              </div>
              
              <div className="space-y-4">
                <p className="font-inter text-muted-foreground">
                  The traditional hard blocks of jaggery, perfect for long-term storage and various culinary uses.
                </p>
                
                <div>
                  <h4 className="font-inter font-semibold text-primary mb-2">Characteristics:</h4>
                  <ul className="space-y-2 font-inter text-sm text-muted-foreground">
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                      Hard, compact texture
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                      Long shelf life (6-12 months)
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                      Rich, intense flavor
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-inter font-semibold text-primary mb-2">Best For:</h4>
                  <ul className="space-y-1 font-inter text-sm text-muted-foreground">
                    <li>• Traditional sweets and desserts</li>
                    <li>• Tea and coffee sweetening</li>
                    <li>• Religious ceremonies</li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="p-8 shadow-warm hover:shadow-golden transition-smooth animate-fade-in border-0 bg-card">
              <div className="bg-gradient-golden rounded-2xl p-6 mb-6 text-center">
                <h3 className="font-playfair text-2xl font-bold text-secondary-foreground mb-2">
                  Liquid Jaggery
                </h3>
                <Badge className="bg-nature-green text-white">
                  Premium Quality
                </Badge>
              </div>
              
              <div className="space-y-4">
                <p className="font-inter text-muted-foreground">
                  Smooth, syrup-like consistency that's perfect for immediate use and modern cooking applications.
                </p>
                
                <div>
                  <h4 className="font-inter font-semibold text-primary mb-2">Characteristics:</h4>
                  <ul className="space-y-2 font-inter text-sm text-muted-foreground">
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                      Smooth, flowing texture
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                      Easy to measure and use
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                      Quick dissolving
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-inter font-semibold text-primary mb-2">Best For:</h4>
                  <ul className="space-y-1 font-inter text-sm text-muted-foreground">
                    <li>• Beverages and smoothies</li>
                    <li>• Baking and modern recipes</li>
                    <li>• Pancakes and waffles</li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="p-8 shadow-warm hover:shadow-golden transition-smooth animate-fade-in border-0 bg-card">
              <div className="bg-gradient-nature rounded-2xl p-6 mb-6 text-center">
                <h3 className="font-playfair text-2xl font-bold text-white mb-2">
                  Powdered Jaggery
                </h3>
                <Badge className="bg-primary text-primary-foreground">
                  Convenient
                </Badge>
              </div>
              
              <div className="space-y-4">
                <p className="font-inter text-muted-foreground">
                  Finely ground jaggery powder that dissolves instantly and measures like regular sugar.
                </p>
                
                <div>
                  <h4 className="font-inter font-semibold text-primary mb-2">Characteristics:</h4>
                  <ul className="space-y-2 font-inter text-sm text-muted-foreground">
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                      Fine, granular texture
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                      Instant dissolving
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                      Easy to store and measure
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-inter font-semibold text-primary mb-2">Best For:</h4>
                  <ul className="space-y-1 font-inter text-sm text-muted-foreground">
                    <li>• Quick cooking and baking</li>
                    <li>• Spice blends and masalas</li>
                    <li>• Ready-to-use applications</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Regional Varieties */}
        <section className="mb-20">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            Regional Specialties
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 shadow-warm border-0 bg-card animate-fade-in">
              <h3 className="font-playfair text-2xl font-semibold text-primary mb-4">
                Sugarcane Jaggery
              </h3>
              <div className="space-y-4">
                <p className="font-inter text-muted-foreground">
                  The most common variety made from fresh sugarcane juice. Known for its rich golden-brown color and robust flavor.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Maharashtra</Badge>
                  <Badge variant="secondary">Uttar Pradesh</Badge>
                  <Badge variant="secondary">Karnataka</Badge>
                </div>
                <ul className="space-y-2 font-inter text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    High iron and potassium content
                  </li>
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    Complex, molasses-like flavor
                  </li>
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    Available year-round
                  </li>
                </ul>
              </div>
            </Card>

            <Card className="p-8 shadow-warm border-0 bg-card animate-fade-in">
              <h3 className="font-playfair text-2xl font-semibold text-primary mb-4">
                Date Palm Jaggery
              </h3>
              <div className="space-y-4">
                <p className="font-inter text-muted-foreground">
                  A premium variety made from date palm sap. Prized for its unique flavor and higher nutritional value.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">West Bengal</Badge>
                  <Badge variant="secondary">Odisha</Badge>
                  <Badge variant="secondary">Assam</Badge>
                </div>
                <ul className="space-y-2 font-inter text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    Lighter color and delicate flavor
                  </li>
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    Seasonal availability (winter)
                  </li>
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    Higher price point
                  </li>
                </ul>
              </div>
            </Card>

            <Card className="p-8 shadow-warm border-0 bg-card animate-fade-in">
              <h3 className="font-playfair text-2xl font-semibold text-primary mb-4">
                Coconut Jaggery
              </h3>
              <div className="space-y-4">
                <p className="font-inter text-muted-foreground">
                  Made from coconut palm sap, this variety has a distinctive flavor and is particularly popular in South India.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Kerala</Badge>
                  <Badge variant="secondary">Tamil Nadu</Badge>
                  <Badge variant="secondary">Karnataka</Badge>
                </div>
                <ul className="space-y-2 font-inter text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    Unique coconut undertones
                  </li>
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    Rich in amino acids
                  </li>
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    Traditional coastal favorite
                  </li>
                </ul>
              </div>
            </Card>

            <Card className="p-8 shadow-warm border-0 bg-card animate-fade-in">
              <h3 className="font-playfair text-2xl font-semibold text-primary mb-4">
                Organic Jaggery
              </h3>
              <div className="space-y-4">
                <p className="font-inter text-muted-foreground">
                  Premium jaggery made from organically grown sugarcane without any chemical fertilizers or pesticides.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-nature-green text-white">Certified Organic</Badge>
                  <Badge variant="secondary">Premium Quality</Badge>
                </div>
                <ul className="space-y-2 font-inter text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    No chemical residues
                  </li>
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    Environmentally sustainable
                  </li>
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    Purest form available
                  </li>
                </ul>
              </div>
            </Card>
          </div>
        </section>

        {/* Selection Guide */}
        <section className="animate-scale-in">
          <div className="bg-gradient-warm rounded-3xl p-8 md:p-12 shadow-warm">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-primary mb-8 text-center">
              How to Choose Quality Jaggery
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-playfair text-xl font-semibold text-primary mb-4">
                  What to Look For
                </h3>
                <ul className="space-y-3 font-inter text-muted-foreground">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-nature-green rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span><strong>Color:</strong> Rich golden-brown, not too dark or light</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-nature-green rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span><strong>Texture:</strong> Firm and solid, should break cleanly</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-nature-green rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span><strong>Aroma:</strong> Sweet, pleasant smell without any off-odors</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-nature-green rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span><strong>Taste:</strong> Sweet with complex flavor notes</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-playfair text-xl font-semibold text-primary mb-4">
                  What to Avoid
                </h3>
                <ul className="space-y-3 font-inter text-muted-foreground">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-destructive rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span><strong>White spots:</strong> May indicate adulteration or poor quality</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-destructive rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span><strong>Too hard/soft:</strong> Indicates improper processing</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-destructive rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span><strong>Strange smell:</strong> Could be contaminated or stale</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-destructive rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span><strong>Artificial additives:</strong> Pure jaggery has no added colors</span>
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

export default Varieties;