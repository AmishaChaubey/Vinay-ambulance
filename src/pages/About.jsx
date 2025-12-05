import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Users, Clock, Award, Phone, ArrowRight, CheckCircle, Shield, Zap, Activity, Star, Ambulance, AlertCircle, Lightbulb, Target, Quote, Calendar, MapPin, Mail, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { IoBookOutline } from "react-icons/io5";

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("mission");
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => setIsVisible(true), []);
  useEffect(() => window.scrollTo(0, 0), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setStatsVisible(true);
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => statsRef.current && observer.unobserve(statsRef.current);
  }, []);

  const stats = [
    { value: "10+", label: "Years of Service", icon: Clock, color: "#2d8efa" },
    { value: "500+", label: "Bodies Preserved", icon: Heart, color: "#2d8efa" },
    { value: "24/7", label: "Availability", icon: Zap, color: "#2d8efa" },
    { value: "100%", label: "Satisfaction", icon: Shield, color: "#2d8efa" },
  ];

  const coreValues = [
    {
      title: "Dignity",
      desc: "We ensure every departed soul is treated with highest respect.",
      icon: Heart
    },
    {
      title: "Reliability",
      desc: "Timely and dependable service for families in difficult moments.",
      icon: Award
    },
    {
      title: "Safety",
      desc: "Advanced preservation technology ensuring proper care and sanitation.",
      icon: Lightbulb
    },
    {
      title: "Transparency",
      desc: "Clear communication and ethical service without hidden charges.",
      icon: Target
    },
    {
      title: "Support",
      desc: "A compassionate team available to guide families throughout process.",
      icon: Users
    },
    {
      title: "24/7 Assistance",
      desc: "Round-the-clock availability to support families whenever needed.",
      icon: Clock
    }
  ];

  const testimonials = [
    { 
      name: "Disha Kumari", 
      text: "Their timely freezer box service brought us great relief during a very difficult time.", 
      rating: 5 
    },
    { 
      name: "Murari Singh", 
      text: "A very professional and respectful team. They handled everything with utmost care.", 
      rating: 5 
    },
    { 
      name: "Rita Kumari", 
      text: "Quick response and well-maintained freezer box. Truly dependable service.", 
      rating: 5 
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Image */}
      <div className="relative overflow-hidden text-white mt-15 h-80 sm:h-96 md:h-[450px] lg:h-[500px]">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/Vinay banner/Contact us.png')" }}>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/95 via-gray-900/70 to-transparent"></div>
        </div>

        <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
          <div className="w-full text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-serif drop-shadow-lg">About Us</h1>
            <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto mb-8 sm:mb-10 drop-shadow px-4">Committed to Helping in Difficult Times</p>
          </div>
        </div>
      </div>

      {/* Mission/Vision/Values - New Card Design */}
      <div className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border-l-4 border-[#ea2849]"
            >
              <div className="flex items-center mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#ea2849] rounded-full flex items-center justify-center mr-3 sm:mr-4">
                  <Heart className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900">Mission</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                To provide dignified, hygienic, and reliable preservation services that support families with compassion and respect during their most difficult moments.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 relative"
            >
              <div className="absolute -top-4 sm:-top-6 left-1/2 transform -translate-x-1/2">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#2d8efa] rounded-full flex items-center justify-center">
                  <Activity className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
              </div>
              <div className="pt-8 sm:pt-12">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 text-center">Vision</h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base text-center">
                  To become most trusted provider of dignified preservation services by upholding unwavering standards of care.
                </p>
              </div>
            </motion.div>

            {/* Values Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border-r-4 border-[#2d8efa]"
            >
              <div className="flex items-center mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#2d8efa] rounded-full flex items-center justify-center mr-3 sm:mr-4">
                  <Shield className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900">Values</h3>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {["Compassion", "Excellence", "Reliability", "Innovation"].map((value, i) => (
                  <div key={i} className="flex items-center">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#ea2849] mr-1 sm:mr-2" />
                    <span className="text-gray-700 text-sm sm:text-base">{value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Enhanced Stats Section */}
      <div ref={statsRef} className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-gray-900 to-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-40 h-40 sm:w-64 sm:h-64 bg-[#ea2849] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 sm:w-64 sm:h-64 bg-[#2d8efa] rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 font-serif"
            >
              Our Impact in <span className="text-[#ea2849]">Numbers</span>
            </motion.h2>
            <div className="w-24 sm:w-32 h-0.5 bg-white mx-auto mb-4 sm:mb-6"></div>
            <p className="text-gray-300 text-base sm:text-lg px-4">Over a decade of dedication to serving families with dignity</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={statsVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-white/20 hover:bg-white/20 transition-all duration-500 hover:scale-105">
                    {/* Decorative corner */}
                    <div className="absolute top-0 right-0 w-8 h-8 sm:w-12 sm:h-12 border-t-2 border-r-2 border-[#ea2849] rounded-tr-xl sm:rounded-tr-2xl opacity-50"></div>
                    
                    {/* Icon with animation */}
                    <div className="relative mb-4 sm:mb-6">
                      <div className="absolute inset-0 bg-white/10 rounded-full blur-xl"></div>
                      <div 
                        className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl flex items-center justify-center"
                        style={{ backgroundColor: stat.color }}
                      >
                        <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                      </div>
                    </div>
                    
                    {/* Animated number */}
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={statsVisible ? { scale: 1 } : {}}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                      className="text-3xl sm:text-4xl font-bold text-white mb-2"
                    >
                      {stat.value}
                    </motion.div>
                    
                    {/* Label */}
                    <div className="text-gray-300 text-xs sm:text-sm uppercase tracking-wide">{stat.label}</div>
                    
                    {/* Progress indicator */}
                    <div className="mt-3 sm:mt-4 h-1 bg-white/20 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full rounded-full"
                        style={{ backgroundColor: stat.color }}
                        initial={{ width: 0 }}
                        animate={statsVisible ? { width: '100%' } : {}}
                        transition={{ duration: 1, delay: index * 0.1 + 0.8 }}
                      ></motion.div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center mt-10 sm:mt-12 md:mt-16"
          >
            <Link to="/contact">
              <button className="bg-white text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold hover:bg-gray-100 transition-all hover:scale-105 inline-flex items-center text-sm sm:text-base">
                <TrendingUp className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                View Our Impact
              </button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Core Values - New Grid Layout */}
      <div className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 font-serif">Core <span className="text-[#ea2849]"> Values</span></h2>
            <div className="w-24 sm:w-32 h-0.5 bg-[#ea2849] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {coreValues.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <div className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 h-full">
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 ${
                      index % 2 === 0 ? 'bg-[#ea2849]/10' : 'bg-[#2d8efa]/10'
                    }`}>
                      <Icon className={`w-6 h-6 sm:w-8 sm:h-8 ${index % 2 === 0 ? 'text-[#ea2849]' : 'text-[#2d8efa]'}`} />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{value.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Testimonials - New Minimal Design */}
      <div className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 font-serif">What Our <span className="text-[#ea2849]"> Clients Say </span> </h2>
            <div className="w-24 sm:w-32 h-0.5 bg-[#2d8efa] mx-auto"></div>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-gray-50 p-6 sm:p-8 rounded-xl sm:rounded-2xl relative"
              >
                <Quote className="absolute top-4 right-4 w-6 h-6 sm:w-8 sm:h-8 text-[#ea2849]/20" />
                <div className="flex mb-3 sm:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-3 sm:mb-4 italic text-base sm:text-lg">"{testimonial.text}"</p>
                <p className="font-bold text-gray-900 text-sm sm:text-base">- {testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA - New Split Design */}
      <div className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gray-900 rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 font-serif">
                  Emergency <span className="text-[#ea2849]">Need Help?</span>
                </h2>
                <p className="text-gray-300 mb-6 sm:mb-8 text-base sm:text-lg">
                  Contact us anytime for compassionate support and professional funeral services
                </p>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#ea2849] mr-2 sm:mr-3" />
                    <span className="text-sm sm:text-base">+91 9211975057</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#2d8efa] mr-2 sm:mr-3" />
                    <span className="text-sm sm:text-base">info@vinayambulance.in</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#ea2849] mr-2 sm:mr-3" />
                    <span className="text-sm sm:text-base">Available 24/7</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-end">
                <Link to="/contact" className="w-full sm:w-auto">
                  <button className="bg-[#ea2849] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold hover:bg-[#ea2849]/90 transition-all hover:scale-105 flex items-center justify-center w-full sm:w-auto text-sm sm:text-base">
                    <Phone className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                    Call Now
                  </button>
                </Link>
                <Link to="/services" className="w-full sm:w-auto">
                  <button className="bg-[#2d8efa] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold hover:bg-[#2d8efa]/90 transition-all hover:scale-105 flex items-center justify-center w-full sm:w-auto text-sm sm:text-base">
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}