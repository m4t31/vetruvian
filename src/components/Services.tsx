import { 
  FileCheck, 
  Building2, 
  TrendingUp, 
  Shield, 
  FileText, 
  Target, 
  Users, 
  GraduationCap,
  Heart 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: FileCheck,
      title: "Financial Company Registration",
      description: "Transform your business model into a compliant regulatory business plan for ADGM and DIFC.",
    },
    {
      icon: Building2,
      title: "Entity Incorporation",
      description: "Seamless company formation in UAE's premier financial and non-financial free zones.",
    },
    {
      icon: TrendingUp,
      title: "Fund Business Advisory",
      description: "Guide fund managers through creation and structuring of GP/LP models, SPVs, and investment companies.",
    },
    {
      icon: Shield,
      title: "Compliance & AML",
      description: "Authorized Compliance Officers, MLROs, and Risk Officers providing excellence without full-time hires.",
    },
    {
      icon: FileText,
      title: "Corporate Secretarial",
      description: "Comprehensive governance solutions, board meeting administration, and statutory compliance.",
    },
    {
      icon: Target,
      title: "Internal Risk Assessments",
      description: "Identify, evaluate, and mitigate risks through comprehensive assessments and due diligence.",
    },
    {
      icon: Users,
      title: "Directorship Services",
      description: "Experienced professionals for Nominee Director, Non-Executive Director, and Shareholder roles.",
    },
    {
      icon: GraduationCap,
      title: "Training Programs",
      description: "Customized training blending local requirements with international best practices.",
    },
    {
      icon: Heart,
      title: "Insurance & Reinsurance",
      description: "Holistic approach for healthcare, insurance, and reinsurance sector incorporation and services.",
    },
  ];

  return (
    <section id="services" className="py-24 relative bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Section header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h3 className="text-primary font-semibold text-sm uppercase tracking-wider">
              Our Services
            </h3>
            <h2 className="text-4xl md:text-5xl font-bold">
              Comprehensive Solutions for{" "}
              <span className="text-gradient">Your Success</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              From regulatory compliance to strategic advisory, we provide end-to-end 
              support for your DeFi and FinTech ventures in the UAE.
            </p>
          </div>

          {/* Services grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card 
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-smooth group hover:shadow-elegant"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center group-hover:shadow-glow transition-smooth">
                    <service.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-smooth">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
