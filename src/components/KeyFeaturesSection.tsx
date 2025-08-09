import { useState, useEffect } from "react";
import { Users, Building, Clock, TrendingUp, Shield, Smartphone, Globe, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const KeyFeaturesSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  const stats = [
    {
      icon: Users,
      number: 50000000,
      suffix: "+",
      label: "Citizens Served",
      description: "Millions of citizens using our digital services",
    },
    {
      icon: Building,
      number: 200,
      suffix: "+",
      label: "Available Services",
      description: "Comprehensive range of government services",
    },
    {
      icon: Clock,
      number: 24,
      suffix: "/7",
      label: "Service Availability",
      description: "Round-the-clock access to all services",
    },
    {
      icon: TrendingUp,
      number: 3,
      suffix: " mins",
      label: "Average Resolution Time",
      description: "Fast processing for most applications",
    },
  ];

  const features = [
    {
      icon: Shield,
      title: "Reliable",
      description: "More than 15 years in business.",
    },
    {
      icon: Smartphone,
      title: "RBI Authorised",
      description: "Wallet Approved under the PSSA Act, RBI.",
    },
    {
      icon: Globe,
      title: "100+ Service Providers",
      description: "Strong relationships with leading service provider.",
    },
    {
      icon: Zap,
      title: "High Commission",
      description: "Industry leading commission and incentives.",
    },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(0) + "M";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(0) + "K";
    }
    return num.toString();
  };

  return (
    <section className="pb-20 bg-muted/30">
      <div className="container px-4">
        {/* Statistics Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Making Digital Governance <span className="text-primary">Accessible</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our platform serves millions of citizens with reliable, secure, and efficient digital services.
          </p>
        </div>
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
          {features.map((feature, index) => (
            <Card 
              key={feature.title}
              className="hover:shadow-elegant rounded-none transition-all duration-300 scale-hover fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

// Count-up animation component
const CountUpAnimation = ({ 
  end, 
  duration, 
  formatNumber 
}: { 
  end: number; 
  duration: number; 
  formatNumber: (num: number) => string;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - percentage, 4);
      setCount(Math.floor(end * easeOutQuart));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{formatNumber(count)}</span>;
};

export default KeyFeaturesSection;