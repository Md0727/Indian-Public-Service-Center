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
      title: "Secure & Compliant",
      description: "Bank-grade security with end-to-end encryption and data protection compliance.",
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Optimized for mobile devices with native app experience.",
    },
    {
      icon: Globe,
      title: "Multi-Language Support",
      description: "Available in multiple regional languages for wider accessibility.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized infrastructure ensuring quick response times.",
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
    <section className="py-20 bg-muted/30">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <Card 
              key={stat.label}
              className="text-center border-0 shadow-sm hover:shadow-elegant transition-all duration-500 scale-hover"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-8">
                <div className="w-16 h-16 mx-auto mb-6 gradient-primary rounded-full flex items-center justify-center">
                  <stat.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                
                <div className="mb-4">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                    {isVisible ? (
                      <CountUpAnimation 
                        end={stat.number} 
                        duration={2000}
                        formatNumber={formatNumber}
                      />
                    ) : (
                      "0"
                    )}
                    {stat.suffix}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {stat.label}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {stat.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={feature.title}
              className="border-0 shadow-sm hover:shadow-elegant transition-all duration-300 scale-hover fade-in"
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