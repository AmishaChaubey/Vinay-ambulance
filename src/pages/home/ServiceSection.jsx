// Funeral & Mortuary Services with Elegant Design
import React, { useState } from "react";
import { Link } from "react-router-dom";

const ServiceSection = () => {
  const [activeCard, setActiveCard] = useState(null);

  const services = [
    {
      img: "/blog-img/3.jpg",
      title: "Memorial Preparation",
      description:
        "Comprehensive assistance with memorial service planning, including venue selection, floral arrangements, and ceremony coordination.",
      link: "/services",
      icon: "🕯️",
    },
    {
      img: "/blog-img/7.jpg",
      title: "Aftercare Support",
      description:
        "Grief counseling resources and support groups to help families navigate through the difficult journey of loss and healing.",
      link: "/services",
      icon: "🤝",
    },
    {
      img: "/blog-img/8.jpg",
      title: "Digital Memorial Services",
      description:
        "Creating lasting online memorials and virtual ceremonies for distant family members to participate in honoring their loved ones.",
      link: "/services",
      icon: "💻",
    },
    {
      img: "/blog-img/9.jpg",
      title: "Burial Arrangements",
      description:
        "Complete burial coordination including cemetery selection, casket choices, and graveside ceremony organization.",
      link: "/services",
      icon: "🌹",
    },
  ];

  return (
    <section className="bg-white py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative z-10">
        
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-5 font-serif leading-tight">
            Our <span className="text-[#ea2849]">Services</span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            Providing compassionate support and professional services to honor your loved ones with dignity and respect
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-8 lg:gap-10">
          {services.map((service, index) => {
            const isActive = activeCard === index;
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
                className={`relative group flex flex-col ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                } bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg overflow-hidden transition-all duration-700 hover:shadow-xl sm:hover:shadow-2xl h-full`}
              >
                
                {/* Image */}
                <div className="w-full md:w-2/5 h-48 sm:h-56 md:h-auto relative overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    className={`w-full h-full object-cover transition-all duration-1000 ${
                      isActive ? "scale-110" : "scale-100"
                    }`}
                  />
                </div>

                {/* Content */}
                <div className="w-full md:w-3/5 p-4 sm:p-6 md:p-6 lg:p-8 flex flex-col justify-between">
                  <div>
                    <h3
                      className={`text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2 sm:mb-3 transition-all duration-500 ${
                        isActive ? "text-[#2d8efa]" : "text-[#ea2849]"
                      } leading-tight`}
                    >
                      {service.title}
                    </h3>

                    <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6">
                      {service.description}
                    </p>
                  </div>

                  {/* Button + Decorative Line */}
                  <div className="flex items-center justify-between mt-auto">
                    <Link
                      to={service.link}
                      className={`inline-flex items-center py-1.5 sm:py-2 px-3 sm:px-4 rounded-lg font-semibold text-xs sm:text-sm md:text-base transition-all duration-500 ${
                        isActive ? "bg-[#2d8efa] text-white" : "bg-[#ea2849] text-white"
                      }`}
                    >
                      Learn More
                      <span
                        className={`ml-1 sm:ml-2 transition-transform duration-500 inline-block ${
                          isActive ? "translate-x-1" : ""
                        }`}
                      >
                        →
                      </span>
                    </Link>

                    <div
                      className={`h-0.5 sm:h-1 rounded-full transition-all duration-500 ${
                        isActive ? "bg-[#2d8efa] w-16 sm:w-20 md:w-24" : "bg-[#ea2849] w-12 sm:w-16 md:w-16"
                      }`}
                    />
                  </div>
                </div>

                {/* Side Glow Line */}
                <div
                  className={`absolute top-0 left-0 h-full w-0.5 sm:w-1 bg-gradient-to-b from-transparent via-[#2d8efa] to-transparent transition-all duration-1000 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                ></div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-10 sm:mt-12 md:mt-16 text-center">
          <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-3 sm:mb-4 px-2">
            Need immediate assistance?
          </p>
          <Link
            to="/contact"
            className="inline-block py-2.5 px-6 sm:py-3 sm:px-8 bg-[#2d8efa] text-white rounded-lg font-semibold text-sm sm:text-base transition-all duration-500 hover:bg-[#ea2849] transform hover:-translate-y-1"
          >
            Contact Us 24/7
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;