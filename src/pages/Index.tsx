import Header from "@/components/Header";
import AnimatedSidebar from "@/components/AnimatedSidebar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import KeyFeaturesSection from "@/components/KeyFeaturesSection";
import NewsUpdatesSection from "@/components/NewsUpdatesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import DepartmentLinksSection from "@/components/DepartmentLinksSection";
import CitizenSupportSection from "@/components/CitizenSupportSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Main Content Layout */}
      <div className="flex flex-col lg:flex-row">
        {/* Animated Sidebar - Full height on desktop, horizontal on mobile */}
        <div className="lg:w-1/3 xl:w-1/4 lg:sticky lg:top-16 lg:h-screen">
          <AnimatedSidebar />
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1">
          <main>
            <HeroSection />
            <ServicesSection />
            <KeyFeaturesSection />
            <HowItWorksSection />
            <DepartmentLinksSection />
            <NewsUpdatesSection />
            <CitizenSupportSection />
          </main>
          <Footer />
        </div>
      </div>

      {/* Emergency Notification Banner - Hidden by default, can be shown via admin */}
      <div 
        id="emergency-banner" 
        className="fixed top-0 left-0 right-0 bg-destructive text-destructive-foreground z-50 p-3 text-center hidden"
      >
        <div className="container">
          <p className="text-sm font-medium">
            🚨 Emergency Notice: Important service updates - 
            <a href="#emergency-info" className="underline ml-1">Click here for details</a>
          </p>
        </div>
      </div>

      {/* Cookie Consent Banner - Shows at bottom */}
      <div 
        id="cookie-banner" 
        className="fixed bottom-0 left-0 right-0 bg-card border-t shadow-lg z-40 p-4"
      >
        <div className="container flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
          <div className="flex-1 text-sm text-muted-foreground">
            We use cookies to improve your experience and ensure secure access to government services. 
            <a href="#privacy" className="text-primary hover:underline ml-1">Learn more</a>
          </div>
          <div className="flex space-x-3">
            <button 
              className="text-sm bg-muted hover:bg-muted/80 px-4 py-2 rounded-md transition-colors"
              onClick={() => document.getElementById('cookie-banner')?.remove()}
            >
              Accept Essential
            </button>
            <button 
              className="text-sm bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-md transition-colors"
              onClick={() => document.getElementById('cookie-banner')?.remove()}
            >
              Accept All
            </button>
          </div>
        </div>
      </div>

      {/* Accessibility Tools - Hidden by default */}
      <div 
        id="accessibility-tools" 
        className="fixed right-4 bottom-20 space-y-2 z-30"
      >
        <button 
          className="w-12 h-12 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg flex items-center justify-center transition-all"
          title="Accessibility Options"
        >
          <span className="text-xs font-bold">A+</span>
        </button>
      </div>

      {/* Live Chat Widget - Bottom right */}
      <div 
        id="chat-widget" 
        className="fixed right-4 bottom-4 z-30"
      >
        <button 
          className="w-14 h-14 bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full shadow-lg flex items-center justify-center transition-all"
          title="Live Chat Support"
        >
          <svg 
            className="w-6 h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" 
            />
          </svg>
        </button>
      </div>

      {/* Back to Top Button */}
      <button 
        id="back-to-top"
        className="fixed right-4 bottom-32 w-12 h-12 bg-accent hover:bg-accent/90 text-accent-foreground rounded-full shadow-lg flex items-center justify-center transition-all opacity-0 pointer-events-none"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        title="Back to Top"
      >
        <svg 
          className="w-5 h-5" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M5 15l7-7 7 7" 
          />
        </svg>
      </button>

      {/* Service Status Indicator */}
      <div 
        id="service-status"
        className="fixed top-20 right-4 z-20 bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium shadow-sm"
      >
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>All Services Online</span>
        </div>
      </div>

      <script>{`
        // Back to top button visibility
        window.addEventListener('scroll', function() {
          const backToTop = document.getElementById('back-to-top');
          if (window.scrollY > 500) {
            backToTop.classList.remove('opacity-0', 'pointer-events-none');
          } else {
            backToTop.classList.add('opacity-0', 'pointer-events-none');
          }
        });

        // Auto-hide cookie banner after 10 seconds if no interaction
        setTimeout(function() {
          const cookieBanner = document.getElementById('cookie-banner');
          if (cookieBanner) {
            cookieBanner.style.display = 'none';
          }
        }, 10000);
      `}</script>
    </div>
  );
};

export default Index;