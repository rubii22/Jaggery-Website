import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-warm">
      <div className="text-center animate-fade-in">
        <div className="mb-8">
          <div className="w-32 h-32 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-6 shadow-warm">
            <span className="font-playfair text-6xl font-bold text-primary-foreground">404</span>
          </div>
        </div>
        <h1 className="font-playfair text-4xl font-bold text-primary mb-4">
          Oops! Page Not Found
        </h1>
        <p className="font-inter text-xl text-muted-foreground mb-8 max-w-md mx-auto">
          The sweet page you're looking for seems to have dissolved. 
          Let's get you back to something delicious!
        </p>
        <Button asChild size="lg" className="bg-gradient-hero text-primary-foreground hover:opacity-90">
          <a href="/">
            <Home className="h-5 w-5 mr-2" />
            Return to Home
          </a>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
