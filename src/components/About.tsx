import { CheckCircle2 } from "lucide-react";

const About = () => {
  const features = [
    "Tailored approach anticipating your business needs",
    "Specialization in structuring international and local companies",
    "Professional corporate services with regulatory assistance",
    "Deep local knowledge and technical expertise",
    "Strong relationships with UAE regulators",
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left column - Text content */}
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-primary font-semibold text-sm uppercase tracking-wider">
                  The Vetruvian Difference
                </h3>
                <h2 className="text-4xl md:text-5xl font-bold">
                  Your Strategic Partner in{" "}
                  <span className="text-gradient">DeFi & FinTech</span>
                </h2>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Vetruvian Management Konsulting L.L.C. offers premier business and compliance 
                consultancy services for technology firms specializing in DeFi and FinTech. 
                We act as your strategic partner to guide companies through the complexities 
                of expansion and establishment within the ADGM, DIFC, VARA, and mainland Abu Dhabi & Dubai.
              </p>

              <div className="space-y-4 pt-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column - Stats card */}
            <div className="relative">
              <div className="bg-card border border-border rounded-2xl p-8 shadow-elegant">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Leading Provider</h3>
                    <p className="text-muted-foreground">
                      Training and expertise in cryptocurrencies, blockchain technology, 
                      and tokenomics
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <div className="text-3xl font-bold text-primary">ADGM</div>
                      <p className="text-sm text-muted-foreground">Authorized Provider</p>
                    </div>
                    <div className="space-y-1">
                      <div className="text-3xl font-bold text-primary">DIFC</div>
                      <p className="text-sm text-muted-foreground">Expert Support</p>
                    </div>
                    <div className="space-y-1">
                      <div className="text-3xl font-bold text-primary">VARA</div>
                      <p className="text-sm text-muted-foreground">Compliance Ready</p>
                    </div>
                    <div className="space-y-1">
                      <div className="text-3xl font-bold text-primary">UAE</div>
                      <p className="text-sm text-muted-foreground">Mainland Access</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground italic">
                      "We are committed to delivering top-tier services and collaborating 
                      with industry-leading professionals."
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative element */}
              <div className="absolute -z-10 -right-4 -bottom-4 w-full h-full bg-primary/5 rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
