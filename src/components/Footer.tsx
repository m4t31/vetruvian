import logo from "@/assets/vetruvian-logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Logo and description */}
            <div className="md:col-span-2 space-y-4">
              <img src={logo} alt="Vetruvian Management Konsulting" className="h-8 w-auto" />
              <p className="text-sm text-muted-foreground max-w-md">
                Premier business and compliance consultancy for DeFi and FinTech firms 
                in Dubai and the UAE. Your vision, our mission.
              </p>
            </div>

            {/* Services */}
            <div className="space-y-4">
              <h3 className="font-semibold">Services</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#services" className="hover:text-primary transition-smooth">Registration & Licensing</a></li>
                <li><a href="#services" className="hover:text-primary transition-smooth">Entity Incorporation</a></li>
                <li><a href="#services" className="hover:text-primary transition-smooth">Compliance & AML</a></li>
                <li><a href="#services" className="hover:text-primary transition-smooth">Fund Advisory</a></li>
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-4">
              <h3 className="font-semibold">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#about" className="hover:text-primary transition-smooth">About Us</a></li>
                <li><a href="#advantages" className="hover:text-primary transition-smooth">Why UAE</a></li>
                <li><a href="#contact" className="hover:text-primary transition-smooth">Contact</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-border">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-sm text-muted-foreground">
                © {currentYear} Vetruvian Management Konsulting L.L.C. All rights reserved.
              </p>
              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <span>Dubai, UAE</span>
                <span>ADGM Authorized</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
