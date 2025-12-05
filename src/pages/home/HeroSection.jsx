import { useState, useEffect } from "react";
import { Phone } from "lucide-react";
import { Link } from "react-router-dom";

const images = ["/Home.png", "/banner5.png", "/banner6.png"];

export default function WelcomeSection() {
  const [index, setIndex] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [currentImageOpacity, setCurrentImageOpacity] = useState(0);

  // Preload all images
  useEffect(() => {
    const preloadImages = async () => {
      const imagePromises = images.map((src) => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.src = src;
          img.onload = resolve;
          img.onerror = reject;
        });
      });

      try {
        await Promise.all(imagePromises);
        setImagesLoaded(true);
        // Fade in the first image after loading
        setTimeout(() => setCurrentImageOpacity(1), 100);
      } catch (error) {
        console.error("Error preloading images:", error);
        // Still set as loaded even if there's an error to show the UI
        setImagesLoaded(true);
        setTimeout(() => setCurrentImageOpacity(1), 100);
      }
    };

    preloadImages();
  }, []);

  // Auto-slide every 4s
  useEffect(() => {
    if (!imagesLoaded) return;
    
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [imagesLoaded]);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Loading background */}
      {!imagesLoaded && (
        <div className="absolute inset-0 bg-gray-900"></div>
      )}

      {/* Background Images with smooth fade */}
      {imagesLoaded && (
        <div
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{ 
            backgroundImage: `url(${images[index]})`,
            opacity: currentImageOpacity
          }}
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 pt-32 sm:pt-40 md:pt-48 pb-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6 leading-tight">
            Supporting You Through Life's Difficult Moments
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Committed to serving families with respect, compassion, and professionalism
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/services" className="w-auto">
              <button className="w-auto px-6 py-3 bg-[#ea2849] text-white rounded-lg font-semibold hover:bg-[#d31333] transition duration-300 shadow-lg">
                Our Services
              </button>
            </Link>
            <Link to="/contact" className="w-auto">
              <button className="w-auto px-6 py-3 bg-white text-gray-800 rounded-lg font-semibold hover:bg-gray-100 transition duration-300 shadow-lg flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setIndex(idx)}
            className={`h-2 sm:h-3 rounded-full transition-all ${
              idx === index 
                ? "bg-white w-6 sm:w-8" 
                : "bg-white/50 w-2 sm:w-3"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          ></button>
        ))}
      </div>
    </section>
  );
}