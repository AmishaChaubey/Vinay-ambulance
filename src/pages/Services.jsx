import React, { useState, useEffect } from 'react';
import { Shield, Activity, Star, CheckCircle, ArrowRight, Phone, MapPin, Clock, Heart, Home, Car, User, Sparkles, Feather, Trees, Sun } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";
import { Link } from 'react-router-dom';

export default function ServicesPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, []);

  const services = [
    {
      id: 1,
      icon: Home,
      title: 'Funeral Services',
      image: "/blog-img/fu.jpg",
      description: 'Complete end-to-end funeral arrangements with dignity and respect',
      details: 'We provide comprehensive funeral services that honor your loved one with dignity. From preparation to final rites, our experienced team ensures every detail is handled with sensitivity and respect.',
      features: ['Complete Arrangements', 'Dignified Handling', 'Documentation Support', '24/7 Availability'],
      color: '#ea2849',
    },
    {
      id: 2,
      icon: Heart,
      title: 'Funeral Ceremony',
      image: "/blog-img/8.jpg",
      description: 'Traditional and contemporary funeral ceremonies conducted with reverence',
      details: 'Our ceremony services blend traditional customs with personal touches to create a meaningful farewell. We coordinate all aspects of ceremony according to your cultural and religious preferences.',
      features: ['Traditional Rituals', 'Custom Ceremonies', 'Flower Arrangements', 'Memorial Setup'],
      color: '#2d8efa',
    },
    {
      id: 3,
      icon: Car,
      title: 'Transportation Services',
      image: "/blog-img/9.jpg",
      description: 'Dignified and respectful transportation for the deceased',
      details: 'We provide specialized transportation services with freezer boxes and proper handling. Our vehicles are equipped to maintain dignity and respect during transit to any location.',
      features: ['Freezer Box Transport', 'Temperature Controlled', 'Professional Staff', 'Multi-location Service'],
      color: '#ea2849',
    },
    {
      id: 4,
      icon: User,
      title: 'Pandit for Funeral',
      image: "/blog-img/pandit2.jpg",
      description: 'Experienced and knowledgeable pandits for conducting funeral rites',
      details: 'We arrange experienced pandits who understand the importance of proper funeral rites. They guide families through the process with patience and respect for traditions.',
      features: ['Experienced Pandits', 'All Rituals Covered', 'Puja Materials', 'Guidance & Support'],
      color: '#2d8efa',
    },
    {
      id: 5,
      icon: User,
      title: 'Deadbody Freezerbox',
      image: "/blog-img/11.jpg",
      description: 'Reliable and hygienic dead body freezer box services for safe preservation.',
      details: 'We provide high-quality freezer boxes designed to preserve the body with proper temperature control. Our team ensures timely delivery, installation, and maintenance, offering families peace of mind during critical moments.',
      features: [
        '24/7 Availability',
        'Hygienic & Temperature-Controlled Freezer Boxes',
        'Doorstep Delivery & Pickup',
        'Professional Handling & Support'
      ],
      color: '#ea2849',
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Compact & Modern */}
      <div className="relative overflow-hidden text-white mt-15 h-80 sm:h-96 md:h-[450px] lg:h-[500px]">
        {/* Background Image */}
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/Vinay banner/Contact us.png')" }}>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/95 via-gray-900/70 to-transparent"></div>
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={`relative max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <div className="w-full text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-serif drop-shadow-lg">Our Services</h1>
            <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto mb-8 sm:mb-10 drop-shadow px-4">Reliable Services, Trusted Care</p>
            <div className="mt-6 sm:mt-10">
              <Link to="/contact">
                <button className="bg-white text-[#ea2849] px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-medium hover:bg-gray-100 transition-all hover:scale-105 inline-flex items-center text-sm sm:text-base">
                  <Phone className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                  Contact Us
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Compact Services Section */}
      <div className="py-12 sm:py-16 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">
              What We <span style={{ color: '#ea2849' }}>Offer</span>
            </h2>
            <div className="w-16 sm:w-24 h-0.5 sm:h-1 mx-auto mb-6" style={{ background: 'linear-gradient(to right, #ea2849, #2d8efa)' }}></div>
          </div>

          {/* Compact Service Cards - Horizontal Layout */}
          <div className="space-y-6 sm:space-y-8 max-w-4xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <div className="bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden">
                    {/* Card Header */}
                    <div className="flex items-center p-4 sm:p-6 border-b" style={{ borderBottomColor: service.color }}>
                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-white shadow-lg">
                        <Icon className="w-6 h-6 sm:w-8 sm:h-8" style={{ color: service.color }} />
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 ml-3 sm:ml-4">{service.title}</h3>
                    </div>
                    
                    {/* Card Content */}
                    <div className="p-4 sm:p-6">
                      <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6">{service.description}</p>
                      
                      {/* Features */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 sm:mb-6">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center">
                            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" style={{ color: service.color }} />
                            <span className="text-gray-700 text-xs sm:text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                      
                      {/* Learn More Button */}
                      <div className="text-center">
                      
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Service Details Section - Compact */}
      <div className="py-12 sm:py-16 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">
              Service <span style={{ color: '#ea2849' }}>Details</span>
            </h2>
            <div className="w-16 sm:w-24 h-0.5 sm:h-1 mx-auto mb-6" style={{ background: 'linear-gradient(to right, #ea2849, #2d8efa)' }}></div>
          </div>

          <div className="bg-gray-50 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg">
            {/* Service Selector */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-8">
              {services.map((service, index) => (
                <button
                  key={service.id}
                  onClick={() => setActiveService(index)}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    activeService === index
                      ? 'text-white shadow-lg'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                  style={{ 
                    backgroundColor: activeService === index ? service.color : '',
                    boxShadow: activeService === index ? `0 4px 12px rgba(0,0,0,0.15)` : ''
                  }}
                >
                  {service.title}
                </button>
              ))}
            </div>
            
            {/* Service Display */}
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
              {/* Image */}
              <div className="relative h-48 sm:h-56 md:h-64 w-full max-w-md mx-auto md:mx-0 rounded-xl overflow-hidden shadow-lg">
                <img 
                  src={services[activeService].image} 
                  alt={services[activeService].title} 
                  className="w-full h-full object-cover" 
                />
              
              </div>
              
              {/* Content */}
              <div className="text-center md:text-left">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">{services[activeService].title}</h3>
                <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed">{services[activeService].details}</p>
                
                {/* Features */}
                <div className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                  {services[activeService].features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 flex-shrink-0" style={{ color: services[activeService].color }} />
                      <span className="text-gray-700 text-sm sm:text-base">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link to="/contact">
                  <button 
                    className="inline-flex items-center px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-medium text-white transition-all hover:scale-105 shadow-lg text-sm sm:text-base"
                    style={{ backgroundColor: services[activeService].color }}
                  >
                    Request This Service
                    <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Process Section - Compact */}
      <div className="py-12 sm:py-16 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">
              How We <span style={{ color: '#ea2849' }}>Support You</span>
            </h2>
            <div className="w-16 sm:w-24 h-0.5 sm:h-1 mx-auto mb-6" style={{ background: 'linear-gradient(to right, #ea2849, #2d8efa)' }}></div>
          </div>

          {/* Compact Process Steps */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { title: 'Contact', icon: Phone, color: '#ea2849' },
              { title: 'Plan', icon: Clock, color: '#2d8efa' },
              { title: 'Execute', icon: Activity, color: '#ea2849' },
              { title: 'Support', icon: Heart, color: '#2d8efa' }
            ].map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="bg-white rounded-xl sm:rounded-2xl shadow-md p-4 sm:p-6 hover:shadow-xl transition-all duration-500">
                    <div 
                      className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4"
                      style={{ backgroundColor: step.color }}
                    >
                      <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA Section - Compact */}
      <div className="py-12 sm:py-16 px-4 sm:px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center p-4 sm:p-6 rounded-full mb-6 sm:mb-8" style={{ backgroundColor: '#ea2849' }}>
            <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 font-serif">
            We're Here <span style={{ color: '#ea2849' }}>To Help</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            Contact us anytime for compassionate support and professional funeral services
          </p>
      <div className="flex flex-row flex-wrap gap-3 sm:gap-4 justify-center">
  <Link to="/contact">
    <button className="bg-[#ea2849] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold hover:bg-[#ea2849]/90 transition-all hover:scale-105 flex items-center justify-center text-sm sm:text-base">
      <Phone className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
      Call Now
    </button>
  </Link>
  <Link to="/services">
    <button className="bg-[#2d8efa] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold hover:bg-[#2d8efa]/90 transition-all hover:scale-105 flex items-center justify-center text-sm sm:text-base">
      Learn More
      <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
    </button>
  </Link>
</div>
        </div>
      </div>
    </div>
  );
}