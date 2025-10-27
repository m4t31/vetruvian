import { MapPin, Scale, Award, TrendingUp, DollarSign, Target } from "lucide-react";

const Advantages = () => {
  const advantages = [
    {
      icon: MapPin,
      title: "Thriving Business Hub",
      description: "Dubai location provides access to a dynamic, rapidly growing business community with direct access to global investors.",
    },
    {
      icon: Scale,
      title: "Favorable Regulatory Environment",
      description: "UAE's regulatory framework based on international best practices ensures a stable and predictable business environment.",
    },
    {
      icon: Award,
      title: "Enhanced Credibility",
      description: "Operating under stringent jurisdictions like ADGM, DIFC, and VARA enhances your company's credibility globally.",
    },
    {
      icon: TrendingUp,
      title: "Revenue Growth",
      description: "Comprehensive corporate services enable diversified revenue streams and sustainable business growth.",
    },
    {
      icon: DollarSign,
      title: "Cost Efficiency",
      description: "Strategic UAE location and business-friendly policies lead to significant operational cost efficiencies.",
    },
    {
      icon: Target,
      title: "Market Access",
      description: "Gateway to Middle East, Africa, and Asian markets with strategic positioning and excellent connectivity.",
    },
  ];

  return (
    <section id="advantages" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Section header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h3 className="text-primary font-semibold text-sm uppercase tracking-wider">
              Strategic Advantages
            </h3>
            <h2 className="text-4xl md:text-5xl font-bold">
              Why Choose{" "}
              <span className="text-gradient">Dubai & UAE</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Position your business in one of the world's most dynamic financial ecosystems 
              with unparalleled strategic and financial benefits.
            </p>
          </div>

          {/* Advantages grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((advantage, index) => (
              <div 
                key={index}
                className="space-y-4 group"
              >
                <div className="w-14 h-14 rounded-xl bg-secondary border border-primary/20 flex items-center justify-center group-hover:border-primary group-hover:shadow-glow transition-smooth">
                  <advantage.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-smooth">
                    {advantage.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {advantage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-16 relative">
            <div className="bg-card border border-border rounded-2xl p-8 md:p-12 text-center space-y-6 shadow-elegant">
              <div className="max-w-2xl mx-auto space-y-4">
                <h3 className="text-3xl font-bold">
                  Ready to Establish Your Presence?
                </h3>
                <p className="text-lg text-muted-foreground">
                  Join the thriving ecosystem of innovative DeFi and FinTech companies 
                  operating from Dubai and the UAE.
                </p>
              </div>
            </div>
            
            {/* Decorative gradient */}
            <div className="absolute inset-0 gradient-accent opacity-5 rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Advantages;
