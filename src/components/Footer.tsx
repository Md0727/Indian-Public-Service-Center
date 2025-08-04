import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube,
  Mail,
  Phone,
  MapPin,
  Shield,
  Eye,
  FileText,
  ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const Footer = () => {
  const quickLinks = [
    { name: "Citizen Services", href: "#services" },
    { name: "Government Departments", href: "#departments" },
    { name: "Document Applications", href: "#documents" },
    { name: "Online Payments", href: "#payments" },
    { name: "Service Status", href: "#tracking" },
    { name: "Digital Certificates", href: "#certificates" },
  ];

  const aboutLinks = [
    { name: "About E-Governance", href: "#about" },
    { name: "Digital India Initiative", href: "#digital-india" },
    { name: "Government Policies", href: "#policies" },
    { name: "Public Grievances", href: "#grievances" },
    { name: "RTI Portal", href: "#rti" },
    { name: "Tenders & Notices", href: "#tenders" },
  ];

  const supportLinks = [
    { name: "Help Center", href: "#help" },
    { name: "User Manual", href: "#manual" },
    { name: "Video Tutorials", href: "#tutorials" },
    { name: "Contact Support", href: "#contact" },
    { name: "Report Issue", href: "#report" },
    { name: "Feedback", href: "#feedback" },
  ];

  const emergencyContacts = [
    { name: "Emergency Services", number: "112" },
    { name: "Citizen Helpline", number: "1077" },
    { name: "Women Helpline", number: "1091" },
    { name: "Child Helpline", number: "1098" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#facebook", name: "Facebook" },
    { icon: Twitter, href: "#twitter", name: "Twitter" },
    { icon: Instagram, href: "#instagram", name: "Instagram" },
    { icon: Linkedin, href: "#linkedin", name: "LinkedIn" },
    { icon: Youtube, href: "#youtube", name: "YouTube" },
  ];

  return (
    <footer className="bg-background border-t">
      <div className="container px-4">
        {/* Newsletter Section */}
        <div className="py-12 border-b">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Stay Connected with Government Updates
            </h3>
            <p className="text-muted-foreground mb-6">
              Get the latest news about new services, policy changes, and important announcements.
            </p>
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Input 
                type="email" 
                placeholder="Enter your email address"
                className="max-w-md"
              />
              <Button className="bg-primary hover:bg-primary/90 px-8">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Government Information */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="h-10 w-10 gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">GOV</span>
              </div>
              <div>
                <h3 className="font-bold text-lg text-foreground">E-Governance</h3>
                <p className="text-xs text-muted-foreground">Digital Services Platform</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Empowering citizens with digital access to government services. 
              Transparent, efficient, and citizen-centric governance for the digital age.
            </p>
            
            {/* Government Seal */}
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-foreground">Government of India</span>
            </div>
            
            {/* Contact Information */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+91-11-2345-6789</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>info@egov.gov.in</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>New Delhi, India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About & Policies */}
          <div>
            <h4 className="font-semibold text-foreground mb-6">About & Policies</h4>
            <ul className="space-y-3">
              {aboutLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center"
                  >
                    {link.name}
                    <ExternalLink className="h-3 w-3 ml-1" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Emergency */}
          <div>
            <h4 className="font-semibold text-foreground mb-6">Support & Help</h4>
            <ul className="space-y-3 mb-6">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <h5 className="font-semibold text-foreground mb-4 text-sm">Emergency Contacts</h5>
            <div className="space-y-2">
              {emergencyContacts.map((contact) => (
                <div key={contact.name} className="flex justify-between items-center text-xs">
                  <span className="text-muted-foreground">{contact.name}</span>
                  <span className="font-medium text-foreground">{contact.number}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Footer */}
        <div className="py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            {/* Copyright */}
            <div className="text-center lg:text-left">
              <p className="text-sm text-muted-foreground">
                © 2024 Government of India. All rights reserved.
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Last updated: August 4, 2024 | Version 3.2.1
              </p>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">Follow us:</span>
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex items-center space-x-4 text-xs">
              <a href="#privacy" className="text-muted-foreground hover:text-primary transition-colors flex items-center">
                <Shield className="h-3 w-3 mr-1" />
                Privacy Policy
              </a>
              <a href="#terms" className="text-muted-foreground hover:text-primary transition-colors flex items-center">
                <FileText className="h-3 w-3 mr-1" />
                Terms of Use
              </a>
              <a href="#accessibility" className="text-muted-foreground hover:text-primary transition-colors flex items-center">
                <Eye className="h-3 w-3 mr-1" />
                Accessibility
              </a>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="pb-6">
          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Security Notice</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              This is an official Government website. Your data is protected with bank-grade security. 
              Never share your login credentials with anyone. Report suspicious activities immediately.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;