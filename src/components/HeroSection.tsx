import { ArrowRight, FileText, CreditCard, AlertCircle, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const HeroSection = () => {
  const quickActions = [
    {
      icon: FileText,
      title: "Apply for Documents",
      description: "Birth certificates, passports, licenses",
      href: "#documents",
    },
    {
      icon: CreditCard,
      title: "Pay Bills & Taxes",
      description: "Property tax, utility bills, fines",
      href: "#payments",
    },
    {
      icon: AlertCircle,
      title: "Report Issues",
      description: "Infrastructure, public services",
      href: "#reports",
    },
    {
      icon: Search,
      title: "Track Applications",
      description: "Check status of your submissions",
      href: "#tracking",
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 gradient-hero"></div>
      <div className="absolute inset-0 bg-dots-white/[0.05] opacity-50"></div>
      
      <div className="container relative z-10 px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          {/* Main Headlines */}
          <div className="mb-8 fade-in">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Digital Governance at{" "}
              <span className="text-accent">Your Fingertips</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
              Access Government Services 24/7 with our comprehensive e-governance platform. 
              Simple, secure, and citizen-centric digital solutions.
            </p>
          </div>

          {/* Quick Access Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {quickActions.map((action, index) => (
              <Card 
                key={action.title}
                className="bg-white/10 border-white/20 hover:bg-white/20 transition-all duration-300 scale-hover cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <action.icon className="h-8 w-8 mx-auto mb-3 text-accent" />
                  <h3 className="font-semibold text-white mb-2">{action.title}</h3>
                  <p className="text-sm text-white/80">{action.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-4 text-lg">
              Get Started Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 px-8 py-4 text-lg"
            >
              Watch Demo
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-count">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">50M+</div>
              <div className="text-sm text-white/80">Citizens Served</div>
            </div>
            <div className="animate-count" style={{ animationDelay: "0.2s" }}>
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">200+</div>
              <div className="text-sm text-white/80">Government Services</div>
            </div>
            <div className="animate-count" style={{ animationDelay: "0.4s" }}>
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">24/7</div>
              <div className="text-sm text-white/80">Service Availability</div>
            </div>
            <div className="animate-count" style={{ animationDelay: "0.6s" }}>
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">99.9%</div>
              <div className="text-sm text-white/80">System Uptime</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;