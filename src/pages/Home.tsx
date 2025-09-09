import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Heart, Leaf, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/jaggery-hero.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/40" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
          <h1 className="font-playfair text-5xl md:text-7xl font-bold text-primary-foreground mb-6">
            Sweetness of Nature
          </h1>
          <p className="font-inter text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Discover the pure, natural goodness of traditional jaggery - 
            nature's perfect sweetener that nourishes your body and soul.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold">
              <Link to="/about">
                Learn More <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/varieties">
                Explore Varieties
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-4">
              Why Choose Jaggery?
            </h2>
            <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the authentic taste and remarkable benefits of this ancient superfood
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center shadow-warm hover:shadow-golden transition-smooth animate-scale-in border-0 bg-card">
              <div className="w-16 h-16 bg-gradient-nature rounded-full flex items-center justify-center mx-auto mb-6">
                <Leaf className="h-8 w-8 text-nature-green" />
              </div>
              <h3 className="font-playfair text-2xl font-semibold text-primary mb-4">
                100% Natural
              </h3>
              <p className="font-inter text-muted-foreground">
                Pure and unrefined, made from fresh sugarcane juice without any artificial chemicals or additives.
              </p>
            </Card>

            <Card className="p-8 text-center shadow-warm hover:shadow-golden transition-smooth animate-scale-in border-0 bg-card">
              <div className="w-16 h-16 bg-gradient-golden rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-playfair text-2xl font-semibold text-primary mb-4">
                Rich in Nutrients
              </h3>
              <p className="font-inter text-muted-foreground">
                Packed with iron, potassium, and antioxidants that boost immunity and support overall health.
              </p>
            </Card>

            <Card className="p-8 text-center shadow-warm hover:shadow-golden transition-smooth animate-scale-in border-0 bg-card">
              <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-playfair text-2xl font-semibold text-primary mb-4">
                Traditional Excellence
              </h3>
              <p className="font-inter text-muted-foreground">
                Crafted using time-honored methods passed down through generations for authentic taste.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 animate-fade-in">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
            Ready to Experience Pure Sweetness?
          </h2>
          <p className="font-inter text-xl mb-8 opacity-90">
            Join thousands who have made the switch to healthier, natural sweetening
          </p>
          <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold">
            <Link to="/contact">
              Get in Touch <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;