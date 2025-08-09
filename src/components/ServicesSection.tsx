import {
  FileText,
  Home,
  Car,
  Building,
  Heart,
  GraduationCap,
  Shield,
  Briefcase,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ServicesSection = () => {
  const services = [
    {
      icon: FileText,
      title: "E-Governance",
      description: "Apply for birth certificates, death certificates, and other vital documents online.",
      features: ["PAN Card", "Income Tax Filing"],
      color: "text-primary",
    },
    {
      icon: Home,
      title: "Banking Services",
      description: "Pay property taxes, view assessments, and download receipts instantly.",
      features: ["Gold Loan Service", "Account Opening"],
      color: "text-secondary",
    },
    {
      icon: Briefcase,
      title: "Payment Services",
      description: "Register your business, apply for licenses, and manage compliance requirements.",
      features: ["Mobile/DTH Recharge", "UPPCL Bill Payments"],
      color: "text-accent",
    },
    // {
    //   icon: Car,
    //   title: "Earn More",
    //   description: "Register vehicles, renew licenses, and access driving-related services.",
    //   features: ["Sahaj Bazaar"],
    //   color: "text-primary",
    // },
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Fast, secure, and always available—offering banking, loan processing, mobile/DTH recharge, and bill payment services to keep your business running 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="hover:shadow-elegant transition-all duration-300 scale-hover fade-in border-0 shadow-sm"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="pb-4">
                <div className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4`}>
                  <service.icon className={`h-6 w-6 ${service.color}`} />
                </div>
                <CardTitle className="text-lg font-semibold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Access Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="px-8">
            View All Services
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;