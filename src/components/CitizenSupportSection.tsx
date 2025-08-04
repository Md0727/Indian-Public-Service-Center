import { useState } from "react";
import { Phone, MessageCircle, HelpCircle, PlayCircle, Mail, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const CitizenSupportSection = () => {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);

  const supportOptions = [
    {
      icon: Phone,
      title: "24/7 Helpline",
      description: "Get instant support over phone",
      contact: "1800-123-4567",
      availability: "Available 24/7",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support agents",
      contact: "Start Chat",
      availability: "Available 6 AM - 12 AM",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: HelpCircle,
      title: "FAQ Section",
      description: "Find answers to common questions",
      contact: "Browse FAQs",
      availability: "Self-service",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: PlayCircle,
      title: "Video Tutorials",
      description: "Watch step-by-step guides",
      contact: "Watch Videos",
      availability: "On-demand",
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
  ];

  const faqs = [
    {
      question: "How do I create a new account?",
      answer: "Click on 'Register' and provide your mobile number and email. You'll receive an OTP for verification.",
      category: "Account",
    },
    {
      question: "How long does document processing take?",
      answer: "Most documents are processed within 3-5 working days. Express services are available for urgent requests.",
      category: "Services",
    },
    {
      question: "Can I track my application status?",
      answer: "Yes, you can track your application in real-time using your application number in the 'Track Application' section.",
      category: "Tracking",
    },
    {
      question: "What payment methods are accepted?",
      answer: "We accept credit/debit cards, net banking, UPI, and digital wallets. All payments are secure and encrypted.",
      category: "Payment",
    },
    {
      question: "How do I download my certificates?",
      answer: "Once approved, certificates are available in your dashboard under 'My Documents' section for download.",
      category: "Documents",
    },
  ];

  const contactReasons = [
    "Technical Issue",
    "Payment Problem",
    "Document Query",
    "Account Access",
    "Service Information",
    "Complaint",
    "Suggestion",
    "Other",
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Citizen Support Center
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're here to help! Get support through multiple channels and find answers to your questions.
          </p>
        </div>

        {/* Support Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {supportOptions.map((option, index) => (
            <Card 
              key={option.title}
              className="hover:shadow-elegant transition-all duration-300 scale-hover cursor-pointer border-0 shadow-sm fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 ${option.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <option.icon className={`h-8 w-8 ${option.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {option.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {option.description}
                </p>
                <div className="mb-4">
                  <Badge variant="outline" className="text-xs">
                    {option.availability}
                  </Badge>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  {option.contact}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* FAQ Section */}
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Frequently Asked Questions
            </h3>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Card 
                  key={index}
                  className="border-0 shadow-sm hover:shadow-md transition-shadow fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-foreground text-sm leading-relaxed flex-1 pr-4">
                        {faq.question}
                      </h4>
                      <Badge variant="secondary" className="text-xs">
                        {faq.category}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button variant="outline">
                View All FAQs
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Contact Us
            </h3>
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Full Name *
                      </label>
                      <Input placeholder="Enter your full name" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Phone Number *
                      </label>
                      <Input placeholder="Enter your phone number" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Email Address *
                    </label>
                    <Input type="email" placeholder="Enter your email address" />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Reason for Contact *
                    </label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a reason" />
                      </SelectTrigger>
                      <SelectContent>
                        {contactReasons.map((reason) => (
                          <SelectItem key={reason} value={reason.toLowerCase().replace(' ', '-')}>
                            {reason}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Message *
                    </label>
                    <Textarea 
                      placeholder="Please describe your issue or question in detail..."
                      rows={4}
                    />
                  </div>

                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Submit Request
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">Office Hours</h4>
                      <p className="text-muted-foreground text-xs">Mon-Fri: 9 AM - 6 PM</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                      <Mail className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">Email Support</h4>
                      <p className="text-muted-foreground text-xs">support@egov.gov.in</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CitizenSupportSection;