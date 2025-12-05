import { useState, useEffect } from "react";
import { Phone, Heart } from "lucide-react";
import { Link } from "react-router-dom";

export default function WelcomeSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div
          className={`text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <Heart className="w-10 h-10 text-[#ea2849]" />
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-serif text-[#2d8efa] mb-6">
            Dignified End-of-Life Services
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto mb-10 leading-relaxed">
           We provide respectful and professional funeral services, offering comfort and support to families during their time of loss. Our services include secure freezer boxes, complete funeral planning, cremation assistance, and efficient transportation solutions. Committed to treating every loved one with dignity, we ensure a seamless and compassionate experience during your most difficult moments.
          </p>

          {/* Services */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10 max-w-2xl mx-auto text-sm">
            <div className="py-3 px-4 bg-[#2d8efa]/10 rounded text-[#2d8efa]">
              Freezer Box
            </div>
            <div className="py-3 px-4 bg-[#ea2849]/10 rounded text-[#ea2849]">
              Funeral Arrangements
            </div>
            <div className="py-3 px-4 bg-[#2d8efa]/10 rounded text-[#2d8efa]">
              Cremation Support
            </div>
            <div className="py-3 px-4 bg-[#ea2849]/10 rounded text-[#ea2849]">
              Transportation
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">

            {/* Blue Button */}
            <Link to="/services">
              <button className="bg-[#2d8efa] text-white px-8 py-3 rounded hover:bg-[#1c73d6] transition-colors">
                Our Services
              </button>
            </Link>

            {/* Red Border Button */}
            <Link to="/contact">
              <button className="border-2 border-[#ea2849] text-[#ea2849] px-8 py-3 rounded hover:bg-[#ea2849]/10 transition-colors flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Contact Us
              </button>
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
}
