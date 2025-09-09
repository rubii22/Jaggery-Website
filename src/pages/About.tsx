import { Card } from "@/components/ui/card";
import { Clock, Droplets, Factory, Users } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-primary mb-6">
            About Jaggery
          </h1>
          <p className="font-inter text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the fascinating story behind nature's golden sweetener, 
            from ancient traditions to modern health benefits.
          </p>
        </div>

        {/* What is Jaggery */}
        <section className="mb-20 animate-scale-in">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-primary mb-6">
                What is Jaggery?
              </h2>
              <div className="space-y-4 font-inter text-lg text-muted-foreground">
                <p>
                  Jaggery, known as "Gur" in Hindi, is a traditional unrefined sugar made from 
                  sugarcane juice or palm sap. Unlike refined white sugar, jaggery retains 
                  all the natural minerals and vitamins present in the original plant.
                </p>
                <p>
                  This golden-brown sweetener has been cherished for centuries across Asia, 
                  Africa, and Latin America, not just for its rich, complex flavor, but also 
                  for its remarkable health benefits and cultural significance.
                </p>
                <p>
                  The word "jaggery" comes from the Portuguese word "jágara," which itself 
                  derives from the Sanskrit "śarkarā," meaning ground or candied sugar.
                </p>
              </div>
            </div>
            <div className="bg-gradient-warm rounded-2xl p-8 shadow-warm">
              <h3 className="font-playfair text-2xl font-semibold text-primary mb-4">
                Key Characteristics
              </h3>
              <ul className="space-y-3 font-inter text-muted-foreground">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Unrefined and completely natural</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Rich golden-brown color</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Complex, molasses-like flavor</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>Packed with minerals and vitamins</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span>No artificial additives or chemicals</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* History */}
        <section className="mb-20">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            A Rich Heritage
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center shadow-warm border-0 bg-card animate-fade-in">
              <Clock className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="font-playfair text-xl font-semibold text-primary mb-2">
                Ancient Origins
              </h3>
              <p className="font-inter text-sm text-muted-foreground">
                Evidence suggests jaggery production dates back over 3000 years in the Indian subcontinent.
              </p>
            </Card>

            <Card className="p-6 text-center shadow-warm border-0 bg-card animate-fade-in">
              <Users className="h-12 w-12 text-nature-green mx-auto mb-4" />
              <h3 className="font-playfair text-xl font-semibold text-primary mb-2">
                Cultural Significance
              </h3>
              <p className="font-inter text-sm text-muted-foreground">
                Used in religious ceremonies, festivals, and traditional medicine across many cultures.
              </p>
            </Card>

            <Card className="p-6 text-center shadow-warm border-0 bg-card animate-fade-in">
              <Factory className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-playfair text-xl font-semibold text-primary mb-2">
                Traditional Methods
              </h3>
              <p className="font-inter text-sm text-muted-foreground">
                Time-honored production techniques passed down through generations of artisans.
              </p>
            </Card>

            <Card className="p-6 text-center shadow-warm border-0 bg-card animate-fade-in">
              <Droplets className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="font-playfair text-xl font-semibold text-primary mb-2">
                Pure Process
              </h3>
              <p className="font-inter text-sm text-muted-foreground">
                Made by simply boiling sugarcane juice until it crystallizes naturally.
              </p>
            </Card>
          </div>
        </section>

        {/* How It's Made */}
        <section className="animate-scale-in">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            How Jaggery is Made
          </h2>
          <div className="bg-gradient-warm rounded-3xl p-8 md:p-12 shadow-warm">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="font-playfair text-2xl font-semibold text-primary mb-6">
                  The Traditional Process
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-gradient-hero rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-primary-foreground font-bold text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="font-inter font-semibold text-primary mb-1">Extraction</h4>
                      <p className="font-inter text-muted-foreground">Fresh sugarcane is crushed to extract the juice using traditional wooden or modern steel crushers.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-gradient-hero rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-primary-foreground font-bold text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="font-inter font-semibold text-primary mb-1">Clarification</h4>
                      <p className="font-inter text-muted-foreground">The juice is filtered and clarified to remove impurities while preserving natural nutrients.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-gradient-hero rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-primary-foreground font-bold text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="font-inter font-semibold text-primary mb-1">Boiling</h4>
                      <p className="font-inter text-muted-foreground">The juice is boiled in large iron pans over controlled heat until it thickens and concentrates.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-gradient-hero rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-primary-foreground font-bold text-sm">4</span>
                    </div>
                    <div>
                      <h4 className="font-inter font-semibold text-primary mb-1">Crystallization</h4>
                      <p className="font-inter text-muted-foreground">The concentrated syrup is cooled and stirred until it crystallizes into the final jaggery form.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-card rounded-2xl p-6 shadow-golden">
                <h4 className="font-playfair text-xl font-semibold text-primary mb-4">
                  Why No Refining?
                </h4>
                <p className="font-inter text-muted-foreground mb-4">
                  Unlike refined sugar, jaggery undergoes minimal processing, which helps preserve:
                </p>
                <ul className="space-y-2 font-inter text-muted-foreground">
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    Essential minerals like iron and potassium
                  </li>
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    Natural vitamins and antioxidants
                  </li>
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    Complex flavors and aromas
                  </li>
                  <li className="flex items-center">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                    Beneficial plant compounds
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

export default About;