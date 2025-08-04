import { Calendar, Clock, ArrowRight, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const NewsUpdatesSection = () => {
  const news = [
    {
      id: 1,
      title: "New Digital Identity Service Launched",
      excerpt: "Citizens can now apply for digital identity cards online with instant verification and secure blockchain technology.",
      date: "2024-08-01",
      category: "New Service",
      urgent: false,
      readTime: "3 min read",
    },
    {
      id: 2,
      title: "Extended Hours for Vehicle Registration",
      excerpt: "Vehicle registration services are now available 24/7 with automated processing and instant approval for eligible vehicles.",
      date: "2024-07-28",
      category: "Service Update",
      urgent: false,
      readTime: "2 min read",
    },
    {
      id: 3,
      title: "Tax Payment Deadline Extended",
      excerpt: "Property tax payment deadline has been extended to August 31st. Citizens can pay online without penalties until the new deadline.",
      date: "2024-07-25",
      category: "Important Notice",
      urgent: true,
      readTime: "1 min read",
    },
    {
      id: 4,
      title: "New Healthcare Portal Integration",
      excerpt: "Integration with national healthcare system allows citizens to access medical records and book appointments seamlessly.",
      date: "2024-07-20",
      category: "Healthcare",
      urgent: false,
      readTime: "4 min read",
    },
    {
      id: 5,
      title: "Mobile App Version 3.0 Released",
      excerpt: "Enhanced user interface, faster processing, and new accessibility features now available on Android and iOS platforms.",
      date: "2024-07-15",
      category: "Technology",
      urgent: false,
      readTime: "2 min read",
    },
    {
      id: 6,
      title: "Cybersecurity Awareness Week",
      excerpt: "Join our cybersecurity awareness program to learn about digital safety and protecting your personal information online.",
      date: "2024-07-10",
      category: "Education",
      urgent: false,
      readTime: "5 min read",
    },
  ];

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      "New Service": "bg-primary text-primary-foreground",
      "Service Update": "bg-secondary text-secondary-foreground",
      "Important Notice": "bg-destructive text-destructive-foreground",
      "Healthcare": "bg-accent text-accent-foreground",
      "Technology": "bg-muted text-muted-foreground",
      "Education": "bg-primary/10 text-primary",
    };
    return colors[category] || "bg-muted text-muted-foreground";
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <section id="news" className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Latest News & Updates
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay informed about new services, policy updates, and important announcements.
          </p>
        </div>

        {/* Featured/Urgent News */}
        <div className="mb-12">
          {news.filter(item => item.urgent).map((item) => (
            <Card key={item.id} className="border-l-4 border-l-destructive bg-destructive/5 mb-4">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <Bell className="h-4 w-4 text-destructive mr-2" />
                      <Badge className="bg-destructive text-destructive-foreground mr-2">
                        Urgent
                      </Badge>
                      <Badge variant="outline">{item.category}</Badge>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {item.excerpt}
                    </p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span className="mr-4">{formatDate(item.date)}</span>
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{item.readTime}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="ml-4">
                    Read More
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Regular News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {news.filter(item => !item.urgent).map((item, index) => (
            <Card 
              key={item.id}
              className="hover:shadow-elegant transition-all duration-300 scale-hover fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge className={getCategoryColor(item.category)}>
                    {item.category}
                  </Badge>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3 mr-1" />
                    {formatDate(item.date)}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-foreground leading-tight">
                  {item.title}
                </h3>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {item.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {item.readTime}
                  </div>
                  <Button variant="ghost" size="sm" className="p-0 h-auto text-primary hover:text-primary/80">
                    Read More
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Subscription */}
        <Card className="gradient-primary text-primary-foreground">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
            <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
              Subscribe to our newsletter and never miss important updates, new service launches, 
              or policy changes that matter to you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 max-w-md mx-auto">
              <Input 
                type="email" 
                placeholder="Enter your email address"
                className="bg-white text-foreground border-0"
              />
              <Button 
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-6 w-full sm:w-auto"
              >
                Subscribe
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default NewsUpdatesSection;