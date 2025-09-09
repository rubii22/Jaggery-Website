import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, ZoomIn } from "lucide-react";
import heroImage from "@/assets/jaggery-hero.jpg";
import varietiesImage from "@/assets/jaggery-varieties.jpg";
import makingImage from "@/assets/jaggery-making.jpg";
import productsImage from "@/assets/jaggery-products.jpg";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: heroImage,
      title: "Premium Jaggery Blocks",
      category: "Products",
      description: "Natural golden-brown jaggery blocks in their pure form"
    },
    {
      src: varietiesImage,
      title: "Different Varieties",
      category: "Types",
      description: "Solid, liquid, and powdered jaggery varieties"
    },
    {
      src: makingImage,
      title: "Traditional Making Process",
      category: "Process",
      description: "Traditional jaggery production in rural settings"
    },
    {
      src: productsImage,
      title: "Artisanal Products",
      category: "Products",
      description: "Various shapes and forms of quality jaggery"
    }
  ];

  const openModal = (imageSrc: string) => {
    setSelectedImage(imageSrc);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-primary mb-6">
            Gallery
          </h1>
          <p className="font-inter text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore the visual journey of jaggery - from traditional production methods 
            to the beautiful variety of products we offer.
          </p>
        </div>

        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in">
          <Badge className="bg-gradient-hero text-primary-foreground font-semibold px-4 py-2">
            All Images
          </Badge>
          <Badge variant="secondary" className="font-semibold px-4 py-2 cursor-pointer hover:bg-secondary/80">
            Products
          </Badge>
          <Badge variant="secondary" className="font-semibold px-4 py-2 cursor-pointer hover:bg-secondary/80">
            Process
          </Badge>
          <Badge variant="secondary" className="font-semibold px-4 py-2 cursor-pointer hover:bg-secondary/80">
            Types
          </Badge>
        </div>

        {/* Image Grid */}
        <section className="mb-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((image, index) => (
              <Card 
                key={index} 
                className="group overflow-hidden shadow-warm hover:shadow-golden transition-smooth animate-scale-in border-0 bg-card cursor-pointer"
                onClick={() => openModal(image.src)}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={image.src} 
                    alt={image.title}
                    className="w-full h-64 object-cover transition-smooth group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth">
                    <Button size="sm" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                      <ZoomIn className="h-4 w-4 mr-2" />
                      View Full Size
                    </Button>
                  </div>
                  <Badge 
                    className="absolute top-4 left-4 bg-gradient-hero text-primary-foreground"
                  >
                    {image.category}
                  </Badge>
                </div>
                <div className="p-6">
                  <h3 className="font-playfair text-xl font-semibold text-primary mb-2">
                    {image.title}
                  </h3>
                  <p className="font-inter text-sm text-muted-foreground">
                    {image.description}
                  </p>
                </div>
              </Card>
            ))}

            {/* Additional placeholder images */}
            <Card className="group overflow-hidden shadow-warm hover:shadow-golden transition-smooth animate-scale-in border-0 bg-card">
              <div className="relative overflow-hidden">
                <div className="w-full h-64 bg-gradient-warm flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="font-playfair text-2xl font-bold text-primary-foreground">J</span>
                    </div>
                    <p className="font-inter text-muted-foreground">More photos coming soon</p>
                  </div>
                </div>
                <Badge className="absolute top-4 left-4 bg-gradient-nature text-white">
                  Coming Soon
                </Badge>
              </div>
              <div className="p-6">
                <h3 className="font-playfair text-xl font-semibold text-primary mb-2">
                  Organic Farming
                </h3>
                <p className="font-inter text-sm text-muted-foreground">
                  Sustainable sugarcane farming practices for premium quality
                </p>
              </div>
            </Card>

            <Card className="group overflow-hidden shadow-warm hover:shadow-golden transition-smooth animate-scale-in border-0 bg-card">
              <div className="relative overflow-hidden">
                <div className="w-full h-64 bg-gradient-golden flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="font-playfair text-2xl font-bold text-primary-foreground">G</span>
                    </div>
                    <p className="font-inter text-secondary-foreground">Gallery expanding</p>
                  </div>
                </div>
                <Badge className="absolute top-4 left-4 bg-gradient-nature text-white">
                  Coming Soon
                </Badge>
              </div>
              <div className="p-6">
                <h3 className="font-playfair text-xl font-semibold text-primary mb-2">
                  Quality Testing
                </h3>
                <p className="font-inter text-sm text-muted-foreground">
                  Behind-the-scenes quality control and testing processes
                </p>
              </div>
            </Card>
          </div>
        </section>

        {/* Production Process Section */}
        <section className="animate-scale-in">
          <div className="bg-gradient-warm rounded-3xl p-8 md:p-12 shadow-warm">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-primary mb-8 text-center">
              From Farm to Table
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-playfair text-2xl font-bold text-primary-foreground">1</span>
                </div>
                <h3 className="font-playfair text-lg font-semibold text-primary mb-2">
                  Harvesting
                </h3>
                <p className="font-inter text-sm text-muted-foreground">
                  Fresh sugarcane harvested at optimal ripeness
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-golden rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-playfair text-2xl font-bold text-secondary-foreground">2</span>
                </div>
                <h3 className="font-playfair text-lg font-semibold text-primary mb-2">
                  Extraction
                </h3>
                <p className="font-inter text-sm text-muted-foreground">
                  Juice extracted using traditional methods
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-nature rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-playfair text-2xl font-bold text-white">3</span>
                </div>
                <h3 className="font-playfair text-lg font-semibold text-primary mb-2">
                  Boiling
                </h3>
                <p className="font-inter text-sm text-muted-foreground">
                  Careful boiling until perfect consistency
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-playfair text-2xl font-bold text-primary-foreground">4</span>
                </div>
                <h3 className="font-playfair text-lg font-semibold text-primary mb-2">
                  Packaging
                </h3>
                <p className="font-inter text-sm text-muted-foreground">
                  Hygienic packaging for freshness and quality
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Image Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-background/95 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="relative max-w-4xl w-full">
              <Button
                variant="outline"
                size="sm"
                onClick={closeModal}
                className="absolute -top-12 right-0 bg-background text-foreground hover:bg-muted z-10"
              >
                <X className="h-4 w-4 mr-2" />
                Close
              </Button>
              <img 
                src={selectedImage} 
                alt="Gallery image" 
                className="w-full h-auto rounded-2xl shadow-warm animate-scale-in"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;