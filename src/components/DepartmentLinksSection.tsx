import { 
  Building, 
  Heart, 
  GraduationCap, 
  Car, 
  Home, 
  TreePine, 
  Shield, 
  Briefcase,
  Users,
  Zap,
  Wheat,
  Gavel
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const DepartmentLinksSection = () => {
  const departments = [
    {
      icon: Heart,
      name: "Healthcare",
      description: "Medical services, health records, vaccination certificates",
      services: 45,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      icon: GraduationCap,
      name: "Education",
      description: "School admissions, scholarships, academic certificates",
      services: 32,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: Car,
      name: "Transportation",
      description: "Vehicle registration, driving licenses, permits",
      services: 28,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: Building,
      name: "Municipal Services",
      description: "Property tax, building permits, utility connections",
      services: 41,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: Home,
      name: "Housing & Urban",
      description: "Housing schemes, urban planning, infrastructure",
      services: 24,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      icon: TreePine,
      name: "Environment",
      description: "Environmental clearances, pollution control, forestry",
      services: 19,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      icon: Shield,
      name: "Public Safety",
      description: "Police services, emergency response, security clearances",
      services: 22,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
    {
      icon: Briefcase,
      name: "Commerce & Trade",
      description: "Business registration, trade licenses, export-import",
      services: 36,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
    {
      icon: Users,
      name: "Social Welfare",
      description: "Pension schemes, disability benefits, social security",
      services: 29,
      color: "text-pink-600",
      bgColor: "bg-pink-50",
    },
    {
      icon: Zap,
      name: "Energy & Power",
      description: "Electricity connections, renewable energy, power subsidies",
      services: 16,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      icon: Wheat,
      name: "Agriculture",
      description: "Farmer registration, crop insurance, agricultural loans",
      services: 31,
      color: "text-lime-600",
      bgColor: "bg-lime-50",
    },
    {
      icon: Gavel,
      name: "Legal & Justice",
      description: "Court services, legal aid, document verification",
      services: 18,
      color: "text-slate-600",
      bgColor: "bg-slate-50",
    },
  ];

  const popularDepartments = departments.slice(0, 4);
  const allDepartments = departments.slice(4);

  return (
    <section id="departments" className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Government Departments
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Quick access to all government departments and their digital services. 
            Find the right department for your needs.
          </p>
        </div>

        {/* Popular Departments - Featured */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">
            Most Popular Departments
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularDepartments.map((dept, index) => (
              <Card 
                key={dept.name}
                className="hover:shadow-elegant transition-all duration-300 scale-hover cursor-pointer border-0 shadow-sm fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className={`w-20 h-20 ${dept.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                    <dept.icon className={`h-10 w-10 ${dept.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {dept.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {dept.description}
                  </p>
                  <div className="flex items-center justify-center space-x-2 mb-4">
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                      {dept.services} Services
                    </span>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    Access Services
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* All Departments Grid */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">
            All Departments
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {allDepartments.map((dept, index) => (
              <Card 
                key={dept.name}
                className="hover:shadow-lg transition-all duration-300 cursor-pointer border-0 shadow-sm group fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 ${dept.bgColor} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <dept.icon className={`h-6 w-6 ${dept.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-foreground mb-1 truncate">
                        {dept.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {dept.services} Services Available
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Emergency Services */}
        <Card className="gradient-hero text-primary-foreground">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Emergency Services</h3>
            <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
              Need immediate assistance? Access emergency services and important helpline numbers.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <Button 
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3"
              >
                Emergency: 112
              </Button>
              <Button 
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3"
              >
                Helpline: 1077
              </Button>
              <Button 
                className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold py-3"
              >
                Report Issue
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default DepartmentLinksSection;