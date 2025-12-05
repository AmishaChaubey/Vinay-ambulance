import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote, Users, Heart } from "lucide-react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(2);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const testimonials = [
    {
      name: "RAJESH KUMAR",
      text: "Their freezer box service is reliable and well-maintained. The team handles everything respectfully.",
      rating: 5,
      role: "Service Partner",
      date: "2 months ago"
    },
    {
      name: "GAURAV SINGH",
      text: "During our difficult time, they provided a freezer box quickly and professionally. Truly grateful.",
      rating: 5,
      role: "Family Member",
      date: "1 month ago"
    },
    {
      name: "ABBAS RAMPURAWALA",
      text: "The freezer box quality and timely delivery brought us peace of mind. Exceptional service.",
      rating: 5,
      role: "Client",
      date: "3 months ago"
    },
    {
      name: "PRIYA SHARMA",
      text: "They handled everything with dignity and care. The preservation service was excellent.",
      rating: 5,
      role: "Family Member",
      date: "2 weeks ago"
    },
    {
      name: "DR. VIKRAM PATEL",
      text: "A dependable service that maintains proper hygiene and preservation standards. Highly recommended.",
      rating: 5,
      role: "Medical Professional",
      date: "1 month ago"
    },
    {
      name: "ANJALI MEHTA",
      text: "The team arrived on time and provided a well-maintained freezer box. Very supportive service.",
      rating: 5,
      role: "Client",
      date: "4 months ago"
    }
  ];

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      setIsAnimating(false);
    }, 400);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex(
        (prev) => (prev - 1 + testimonials.length) % testimonials.length
      );
      setIsAnimating(false);
    }, 400);
  };

  const getVisibleTestimonials = () => {
    return Array.from({ length: cardsPerView }, (_, i) =>
      testimonials[(currentIndex + i) % testimonials.length]
    );
  };

  // Responsive logic
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 640) setCardsPerView(1);
      else if (window.innerWidth < 1024) setCardsPerView(2);
      else setCardsPerView(3);
    };

    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [isAnimating]);

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="relative bg-gradient-to-b from-gray-50 to-white py-20 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg mb-6">
            <Heart className="w-10 h-10 text-gray-700" />
          </div>
          <h2 className="text-5xl font-light mb-4 font-serif text-black">
            Voices of <span className="font-medium text-[#ea2849]">Trust</span>
          </h2>
          <div className="flex justify-center items-center space-x-4 mb-6">
            <div className="h-px w-20 bg-gray-300"></div>
            <span className="text-sm text-gray-500 tracking-wider uppercase">Testimonials</span>
            <div className="h-px w-20 bg-gray-300"></div>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from families who found comfort and support through our services
          </p>
        </div>

        {/* Testimonials Container - Unique Floating Design */}
        <div className="relative">
          {/* Navigation Arrows - Redesigned */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center hover:shadow-2xl transition-all hover:scale-110 -translate-x-6"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center hover:shadow-2xl transition-all hover:scale-110 translate-x-6"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>

          {/* Testimonials Grid - Unique Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-8">
            {getVisibleTestimonials().map((testimonial, index) => (
              <div
                key={index}
                className={`relative group transition-all duration-700 ${
                  isAnimating ? 'opacity-0 scale-90 rotate-1' : 'opacity-100 scale-100 rotate-0'
                }`}
                style={{ 
                  transform: `translateY(${index % 2 === 0 ? '0' : '20px'})`,
                  transitionDelay: `${index * 100}ms`
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Card with unique shape */}
                <div className="relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  {/* Top decoration */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200"></div>
                  
                  {/* Quote decoration */}
                  <div className="absolute top-4 right-4 text-gray-100">
                    <Quote className="w-16 h-16" />
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    {/* Rating and Date */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <span className="text-xs text-gray-400">{testimonial.date}</span>
                    </div>

                    {/* Testimonial Text */}
                    <p className="text-gray-700 leading-relaxed mb-6 min-h-[80px]">
                      {testimonial.text}
                    </p>

                    {/* User Info - Redesigned */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="relative">
                          <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center text-gray-700 font-bold mr-3">
                            {getInitials(testimonial.name)}
                          </div>
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                          <p className="text-xs text-gray-500">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Hover effect - bottom accent */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-[#ea2849] transform origin-left transition-transform duration-500 ${
                    hoveredIndex === index ? 'scale-x-100' : 'scale-x-0'
                  }`}></div>
                </div>

                {/* Floating decoration */}
               
              </div>
            ))}
          </div>
        </div>

        {/* Progress Indicators - Unique Design */}
        <div className="flex justify-center mt-12">
          <div className="inline-flex items-center space-x-3 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-md">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  index === currentIndex
                    ? "bg-gray-800 w-8"
                    : "bg-gray-300 hover:bg-gray-400 w-2"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

    
      </div>
    </div>
  );
}