import { ArrowRight, Shield, TrendingUp, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-dark opacity-50" />
      
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-secondary/50 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/20">
            <Globe className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Dubai | ADGM | DIFC | VARA</span>
          </div>

          {/* Main headline */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="text-gradient">Your Vision,</span>
            <br />
            <span className="text-foreground">Our Mission</span>
          </h1>

          {/* Tagline */}
          <p className="text-2xl md:text-3xl font-semibold text-primary">
            Architecture of Your Ambition
          </p>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Premier business and compliance consultancy for DeFi and FinTech firms. 
            Navigate the complexities of expansion in the UAE with confidence.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button variant="hero" size="xl" className="group">
              Start Your Journey
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-smooth" />
            </Button>
            <Button variant="outline" size="xl">
              Explore Services
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto">
            <div className="space-y-2">
              <div className="flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground">Compliance Focus</div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary">Expert</div>
              <div className="text-sm text-muted-foreground">Local Knowledge</div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary">Multi</div>
              <div className="text-sm text-muted-foreground">Jurisdictions</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
