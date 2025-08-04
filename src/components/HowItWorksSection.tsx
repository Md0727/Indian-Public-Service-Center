import { UserPlus, Search, FileText, Eye, Bell } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const HowItWorksSection = () => {
  const steps = [
    {
      step: 1,
      icon: UserPlus,
      title: "Register/Login",
      description: "Create your secure digital identity or login with existing credentials. One-time setup for lifetime access.",
      details: ["Verify with OTP", "Secure authentication", "Digital ID creation"],
    },
    {
      step: 2,
      icon: Search,
      title: "Select Service",
      description: "Browse and select from 200+ government services organized by categories. Use smart search to find exactly what you need.",
      details: ["Service catalog", "Smart filters", "Service recommendations"],
    },
    {
      step: 3,
      icon: FileText,
      title: "Submit Application",
      description: "Fill out digital forms with pre-populated data and upload required documents. Smart validation ensures error-free submissions.",
      details: ["Auto-fill forms", "Document upload", "Instant validation"],
    },
    {
      step: 4,
      icon: Eye,
      title: "Track Progress",
      description: "Monitor your application status in real-time with detailed timeline and automatic notifications at each stage.",
      details: ["Real-time tracking", "Status notifications", "Timeline view"],
    },
    {
      step: 5,
      icon: Bell,
      title: "Receive Updates",
      description: "Get instant notifications when your application is processed. Download certificates and documents directly to your device.",
      details: ["Instant alerts", "Digital certificates", "Home delivery options"],
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get any government service in 5 simple steps. Our streamlined process ensures 
            quick and hassle-free access to all digital services.
          </p>
        </div>

        {/* Desktop Version - Horizontal Flow */}
        <div className="hidden lg:block mb-16">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent opacity-30"></div>
            
            <div className="grid grid-cols-5 gap-8">
              {steps.map((step, index) => (
                <div key={step.step} className="relative">
                  {/* Step Circle */}
                  <div className="relative z-10 w-32 h-32 mx-auto mb-6 gradient-primary rounded-full flex items-center justify-center shadow-elegant">
                    <div className="text-center">
                      <step.icon className="h-8 w-8 text-primary-foreground mx-auto mb-2" />
                      <span className="text-sm font-bold text-primary-foreground">Step {step.step}</span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <Card className="text-center border-0 shadow-sm hover:shadow-elegant transition-all duration-300">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                        {step.description}
                      </p>
                      <div className="space-y-1">
                        {step.details.map((detail, idx) => (
                          <div key={idx} className="flex items-center justify-center text-xs text-muted-foreground">
                            <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
                            {detail}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Version - Vertical Flow */}
        <div className="lg:hidden space-y-8">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              {/* Vertical Connection Line */}
              {index < steps.length - 1 && (
                <div className="absolute left-8 top-20 w-0.5 h-16 bg-gradient-to-b from-primary to-secondary opacity-30 z-0"></div>
              )}
              
              <div className="flex items-start space-x-6">
                {/* Step Circle */}
                <div className="relative z-10 w-16 h-16 gradient-primary rounded-full flex items-center justify-center shadow-elegant flex-shrink-0">
                  <step.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                
                {/* Content */}
                <Card className="flex-1 border-0 shadow-sm hover:shadow-elegant transition-all duration-300 fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                  <CardContent className="p-6">
                    <div className="flex items-center mb-3">
                      <span className="text-sm font-bold text-primary mr-2">Step {step.step}</span>
                      <h3 className="text-lg font-semibold text-foreground">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {step.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {step.details.map((detail, idx) => (
                        <div key={idx} className="flex items-center text-xs text-muted-foreground">
                          <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
                          {detail}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="gradient-primary text-primary-foreground max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
              <p className="text-primary-foreground/90 mb-6">
                Join millions of citizens already using our digital platform for all their government service needs.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-3 rounded-md transition-colors">
                  Create Account
                </button>
                <button className="border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 py-3 rounded-md transition-colors">
                  Watch Tutorial
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;