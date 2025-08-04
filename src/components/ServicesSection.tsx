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
      title: "Document Applications",
      description: "Apply for birth certificates, death certificates, and other vital documents online.",
      features: ["Digital verification", "Express processing", "Home delivery"],
      color: "text-primary",
    },
    {
      icon: Home,
      title: "Property Tax Payment",
      description: "Pay property taxes, view assessments, and download receipts instantly.",
      features: ["Online payment", "Tax calculator", "Payment history"],
      color: "text-secondary",
    },
    {
      icon: Briefcase,
      title: "Business Licenses",
      description: "Register your business, apply for licenses, and manage compliance requirements.",
      features: ["One-stop registration", "Compliance tracking", "Renewal alerts"],
      color: "text-accent",
    },
    {
      icon: Car,
      title: "Vehicle Registration",
      description: "Register vehicles, renew licenses, and access driving-related services.",
      features: ["Digital RC", "License renewal", "Traffic challans"],
      color: "text-primary",
    },
    {
      icon: Building,
      title: "Building Permits",
      description: "Apply for construction permits, track approvals, and ensure compliance.",
      features: ["Plan approval", "Inspection scheduling", "Compliance certificates"],
      color: "text-secondary",
    },
    {
      icon: Heart,
      title: "Healthcare Services",
      description: "Access public health services, book appointments, and manage health records.",
      features: ["Appointment booking", "Health records", "Vaccination certificates"],
      color: "text-accent",
    },
    {
      icon: GraduationCap,
      title: "Education Services",
      description: "School admissions, scholarship applications, and academic certificate services.",
      features: ["Online admissions", "Scholarship portal", "Certificate verification"],
      color: "text-primary",
    },
    {
      icon: Shield,
      title: "Social Security",
      description: "Apply for social security benefits, pensions, and welfare schemes.",
      features: ["Benefit applications", "Status tracking", "Direct transfers"],
      color: "text-secondary",
    },
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comprehensive Government Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Access all government services from a single platform. Fast, secure, and available 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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