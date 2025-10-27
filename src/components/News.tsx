import { Calendar, ArrowRight, TrendingUp, Shield, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const News = () => {
  const posts = [
    {
      icon: Shield,
      date: "March 2025",
      title: "New VARA Regulations: What You Need to Know",
      excerpt: "Understanding the latest regulatory updates for virtual asset service providers in Dubai and how they impact your business operations.",
      category: "Regulatory Updates",
    },
    {
      icon: TrendingUp,
      date: "February 2025",
      title: "DeFi Growth in UAE: 2025 Market Analysis",
      excerpt: "Exploring the rapid expansion of decentralized finance in the UAE market and opportunities for new entrants in ADGM and DIFC.",
      category: "Market Insights",
    },
    {
      icon: Globe,
      date: "January 2025",
      title: "ADGM Expands FinTech Framework",
      excerpt: "Abu Dhabi Global Market introduces enhanced support for innovative financial technology companies with streamlined licensing processes.",
      category: "Industry News",
    },
  ];

  return (
    <section id="news" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Section header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h3 className="text-primary font-semibold text-sm uppercase tracking-wider">
              News & Updates
            </h3>
            <h2 className="text-4xl md:text-5xl font-bold">
              Stay Informed on{" "}
              <span className="text-gradient">Industry Developments</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Latest insights, regulatory updates, and market trends in DeFi, 
              FinTech, and blockchain across the UAE ecosystem.
            </p>
          </div>

          {/* News grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <Card 
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-smooth group cursor-pointer"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-lg bg-secondary border border-primary/20 flex items-center justify-center group-hover:border-primary group-hover:shadow-glow transition-smooth">
                      <post.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-smooth leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-2">
                    <button className="text-primary text-sm font-medium flex items-center group-hover:gap-2 gap-1 transition-smooth">
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* View all button */}
          <div className="text-center pt-4">
            <Button variant="outline" size="lg">
              View All News & Updates
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;
