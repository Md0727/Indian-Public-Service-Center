import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import smartCityImage from "@/assets/smart-city-services.jpg";
import digitalDocsImage from "@/assets/digital-documents.jpg";
import citizenPortalImage from "@/assets/citizen-portal.jpg";
import governmentDeptImage from "@/assets/government-departments.jpg";

const AnimatedSidebar = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const slides = [
    {
      image: smartCityImage,
      title: "Smart City Initiatives",
      description: "Experience the future of urban living with our integrated smart city solutions and digital infrastructure.",
    },
    {
      image: digitalDocsImage,
      title: "Digital Documentation",
      description: "Streamlined document processing with paperless workflows and instant digital verification.",
    },
    {
      image: citizenPortalImage,
      title: "Citizen Service Portal",
      description: "One-stop platform for all government services, accessible 24/7 from anywhere.",
    },
    {
      image: governmentDeptImage,
      title: "Government Departments",
      description: "Modernized department operations with enhanced citizen engagement and transparency.",
    },
  ];

  useEffect(() => {
    if (isPlaying && !isHovered) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, isHovered, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative w-full h-96 lg:h-screen overflow-hidden rounded-lg shadow-elegant">
      {/* Image Container */}
      <div
        className="relative w-full h-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          </div>
        ))}

        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="slide-animation">
            <h3 className="text-2xl lg:text-3xl font-bold mb-2">
              {slides[currentSlide].title}
            </h3>
            <p className="text-sm lg:text-base opacity-90 max-w-md">
              {slides[currentSlide].description}
            </p>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="absolute top-4 right-4 flex items-center space-x-2">
          <Button
            size="icon"
            variant="secondary"
            onClick={togglePlayPause}
            className="bg-white/20 hover:bg-white/30 text-white border-0"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* Arrow Navigation */}
        <Button
          size="icon"
          variant="secondary"
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white border-0"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        <Button
          size="icon"
          variant="secondary"
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white border-0"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>

        {/* Progress Indicators */}
        <div className="absolute bottom-24 left-6 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-white scale-125"
                  : "bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
          <div
            className="h-full bg-accent transition-all duration-300"
            style={{
              width: `${((currentSlide + 1) / slides.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Mobile Horizontal Scroll Indicators */}
      <div className="lg:hidden absolute bottom-4 left-0 right-0 flex justify-center space-x-2 px-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-8 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-accent"
                : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default AnimatedSidebar;