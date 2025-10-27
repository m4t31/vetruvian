import { Mail, MessageSquare, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-3xl p-8 md:p-16 shadow-elegant relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/2 h-full gradient-accent opacity-5 blur-3xl" />
            
            <div className="relative z-10 space-y-8 text-center">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold">
                  Let's Build Your{" "}
                  <span className="text-gradient">Future Together</span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Connect with our team of experts to discuss how we can help 
                  establish and grow your DeFi or FinTech business in the UAE.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button variant="hero" size="xl" className="group">
                  <Mail className="mr-2 w-5 h-5" />
                  Get in Touch
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-smooth" />
                </Button>
                <Button variant="outline" size="xl">
                  <MessageSquare className="mr-2 w-5 h-5" />
                  Schedule Consultation
                </Button>
              </div>

              <div className="pt-8 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Vetruvian Management Konsulting L.L.C. | Dubai, UAE
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Serving ADGM, DIFC, VARA, and mainland Abu Dhabi & Dubai
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
