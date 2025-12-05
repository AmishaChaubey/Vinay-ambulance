import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Users, Award, Heart, Shield, Truck } from 'lucide-react';

const WhyChooseUs = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const services = [
    {
      icon: <Heart className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Dignified Handling",
      description: "We treat every individual with utmost respect and dignity, ensuring proper care during difficult times.",
      bgIcon: "from-[#ea2849] to-[#d61334]"
    },
    {
      icon: <Users className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Professional Staff",
      description: "Trained and compassionate professionals who understand the importance of respectful service.",
      bgIcon: "from-[#ea2849] to-[#d61334]"
    },
    {
      icon: <Clock className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "24/7 Availability",
      description: "Round-the-clock service to assist you whenever the need arises, without delay.",
      bgIcon: "from-[#ea2849] to-[#d61334]"
    },
    {
      icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Proper Equipment",
      description: "Modern freezer boxes and transportation equipment maintained to the highest standards.",
      bgIcon: "from-[#ea2849] to-[#d61334]"
    },
    {
      icon: <Award className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Respectful Service",
      description: "Committed to providing services with compassion, sensitivity, and cultural awareness.",
      bgIcon: "from-[#ea2849] to-[#d61334]"
    },
    {
      icon: <Truck className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Wide Coverage",
      description: "Serving multiple communities with a fleet of specialized vehicles ready to assist.",
      bgIcon: "from-[#ea2849] to-[#d61334]"
    }
  ];

  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-serif">
        
        {/* Section Header */}
        <motion.div
          className="mb-8 sm:mb-12 lg:mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 bg-white/80 backdrop-blur-sm text-[#2d8efa] rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-6 shadow-sm">
            <span className="w-2 h-2 bg-[#ea2849] rounded-full mr-2 animate-pulse"></span>
            WHY CHOOSE US
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
            Honoring Loved<span className="text-[#ea2849]"> Ones with</span> Compassionate Care
          </h2>

          <div className="flex justify-center mb-4 sm:mb-6">
            <div className="h-1 w-16 sm:w-24 bg-[#ea2849] rounded-full"></div>
          </div>

          <p className="text-gray-700 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed px-2 sm:px-0">
            We deliver dignified funeral and mortuary services, ensuring compassion and respect at every step. From freezer box solutions to transportation and ceremony guidance, we manage all arrangements with care during difficult times.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="relative group cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <motion.div
                className="relative bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg overflow-hidden transition-transform duration-300"
              >
                <div className="relative p-5 sm:p-6 lg:p-8 flex flex-col h-auto sm:h-64">
                  <div className="relative mb-4 sm:mb-6">
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.bgIcon} rounded-xl sm:rounded-2xl opacity-10 blur-xl`}></div>
                    <div className={`relative w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${service.bgIcon} rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-md sm:shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                      {service.icon}
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 group-hover:text-[#2d8efa] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <div className="h-1 w-12 sm:w-16 bg-gradient-to-r from-[#ea2849] to-[#2d8efa] rounded-full mb-2"></div>

                  {/* Description - Always visible on mobile, animated on desktop */}
                  <div className="mt-auto">
                    {/* Mobile: Always visible description */}
                    <div className="sm:hidden">
                      <p className="text-gray-700 text-xs leading-relaxed mt-2">
                        {service.description}
                      </p>
                   
                    </div>
                    
                    {/* Desktop: Animated description on hover */}
                    <motion.div
                      className="hidden sm:block overflow-hidden"
                      initial={{ height: 0 }}
                      animate={{ height: hoveredIndex === index ? "auto" : 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <p className="text-gray-700 text-sm leading-relaxed mt-2">
                        {service.description}
                      </p>
             
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default WhyChooseUs;