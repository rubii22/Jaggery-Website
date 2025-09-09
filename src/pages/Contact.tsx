import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    toast({
      title: "Message Sent Successfully!",
      description: "Thank you for your inquiry. We'll get back to you within 24 hours.",
    });
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-primary mb-6">
            Contact Us
          </h1>
          <p className="font-inter text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to experience the natural sweetness of pure jaggery? 
            Get in touch with us for bulk orders, wholesale inquiries, or any questions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="animate-scale-in">
            <Card className="p-8 shadow-warm border-0 bg-card">
              <div className="mb-6">
                <h2 className="font-playfair text-3xl font-bold text-primary mb-2">
                  Send us a Message
                </h2>
                <p className="font-inter text-muted-foreground">
                  Fill out the form below and we'll respond within 24 hours
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-inter font-medium text-primary">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="border-border focus:border-secondary"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-inter font-medium text-primary">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="border-border focus:border-secondary"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-inter font-medium text-primary">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="border-border focus:border-secondary"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="font-inter font-medium text-primary">
                      Subject *
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="border-border focus:border-secondary"
                      placeholder="What's this about?"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="font-inter font-medium text-primary">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    className="border-border focus:border-secondary min-h-32"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg" 
                  className="w-full bg-gradient-hero text-primary-foreground hover:opacity-90 font-semibold"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-8 animate-fade-in">
            {/* Business Info */}
            <Card className="p-8 shadow-warm border-0 bg-card">
              <h3 className="font-playfair text-2xl font-bold text-primary mb-6">
                Get in Touch
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-inter font-semibold text-primary mb-1">
                      Visit Our Location
                    </h4>
                    <p className="font-inter text-muted-foreground">
                      123 Jaggery Farm Road<br />
                      Natural Valley, Maharashtra 415001<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-golden rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-inter font-semibold text-primary mb-1">
                      Call Us
                    </h4>
                    <p className="font-inter text-muted-foreground">
                      +91 98765 43210<br />
                      +91 98765 43211 (Wholesale)
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-nature rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-inter font-semibold text-primary mb-1">
                      Email Us
                    </h4>
                    <p className="font-inter text-muted-foreground">
                      info@jaggeryworld.com<br />
                      wholesale@jaggeryworld.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-inter font-semibold text-primary mb-1">
                      Business Hours
                    </h4>
                    <p className="font-inter text-muted-foreground">
                      Monday - Saturday: 9:00 AM - 6:00 PM<br />
                      Sunday: 10:00 AM - 4:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Services */}
            <Card className="p-8 shadow-warm border-0 bg-card">
              <h3 className="font-playfair text-2xl font-bold text-primary mb-6">
                Our Services
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <Badge className="bg-gradient-hero text-primary-foreground mr-3">
                    ✓
                  </Badge>
                  <span className="font-inter text-muted-foreground">
                    Bulk jaggery supply
                  </span>
                </div>
                
                <div className="flex items-center">
                  <Badge className="bg-gradient-golden text-secondary-foreground mr-3">
                    ✓
                  </Badge>
                  <span className="font-inter text-muted-foreground">
                    Wholesale distribution
                  </span>
                </div>
                
                <div className="flex items-center">
                  <Badge className="bg-gradient-nature text-white mr-3">
                    ✓
                  </Badge>
                  <span className="font-inter text-muted-foreground">
                    Custom packaging solutions
                  </span>
                </div>
                
                <div className="flex items-center">
                  <Badge className="bg-gradient-hero text-primary-foreground mr-3">
                    ✓
                  </Badge>
                  <span className="font-inter text-muted-foreground">
                    Quality certification
                  </span>
                </div>
                
                <div className="flex items-center">
                  <Badge className="bg-gradient-golden text-secondary-foreground mr-3">
                    ✓
                  </Badge>
                  <span className="font-inter text-muted-foreground">
                    Pan-India delivery
                  </span>
                </div>
                
                <div className="flex items-center">
                  <Badge className="bg-gradient-nature text-white mr-3">
                    ✓
                  </Badge>
                  <span className="font-inter text-muted-foreground">
                    Export services
                  </span>
                </div>
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="p-8 shadow-warm border-0 bg-gradient-warm">
              <h3 className="font-playfair text-2xl font-bold text-primary mb-6 text-center">
                Why Choose Us
              </h3>
              
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="font-playfair text-3xl font-bold text-primary mb-2">
                    15+
                  </div>
                  <p className="font-inter text-sm text-muted-foreground">
                    Years of Experience
                  </p>
                </div>
                
                <div>
                  <div className="font-playfair text-3xl font-bold text-primary mb-2">
                    500+
                  </div>
                  <p className="font-inter text-sm text-muted-foreground">
                    Happy Customers
                  </p>
                </div>
                
                <div>
                  <div className="font-playfair text-3xl font-bold text-primary mb-2">
                    100%
                  </div>
                  <p className="font-inter text-sm text-muted-foreground">
                    Pure & Natural
                  </p>
                </div>
                
                <div>
                  <div className="font-playfair text-3xl font-bold text-primary mb-2">
                    24/7
                  </div>
                  <p className="font-inter text-sm text-muted-foreground">
                    Customer Support
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;