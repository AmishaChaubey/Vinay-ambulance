import { useState, useEffect } from 'react';
import { Clock, Heart, Calendar, Shield, Users } from 'lucide-react';

const StatsBar = () => {
  const [counters, setCounters] = useState({
    responseTime: 0,
    bodiesPreserved: 0,
    availability: 0
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const responseTimer = setTimeout(() => {
      let count = 0;
      const interval = setInterval(() => {
        count++;
        if (count >= 8) clearInterval(interval);
        setCounters(prev => ({ ...prev, responseTime: count }));
      }, 200);
    }, 300);

    const bodiesTimer = setTimeout(() => {
      let count = 0;
      const interval = setInterval(() => {
        count += 500;
        if (count >= 10000) {
          clearInterval(interval);
          count = 10000;
        }
        setCounters(prev => ({ ...prev, bodiesPreserved: count }));
      }, 50);
    }, 500);

    setTimeout(() => {
      setCounters(prev => ({ ...prev, availability: 24 }));
    }, 700);

    return () => {
      clearTimeout(responseTimer);
      clearTimeout(bodiesTimer);
    };
  }, []);

  const stats = [
    {
      value: counters.responseTime,
      suffix: 'min',
      label: 'Response Time',
      icon: <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-[#ea2849]" />,
      description: 'Quick assistance when needed'
    },
    {
      value: counters.bodiesPreserved,
      suffix: '+',
      label: 'Bodies Preserved',
      icon: <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-[#ea2849]" />,
      description: 'With dignity and respect'
    },
    {
      value: counters.availability,
      suffix: '/7',
      label: 'Service Availability',
      icon: <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-[#2d8efa]" />,
      description: 'Always here for you'
    }
  ];

  return (
    <div className="relative bg-white py-8 sm:py-12 md:py-16 px-4 sm:px-6 overflow-hidden">

      {/* Colored Background Flares */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-0 left-0 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] bg-[#2d8efa]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] bg-[#ea2849]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-14">
          <div className="inline-flex items-center px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 bg-[#2d8efa]/10 text-[#2d8efa] rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-6">
            <Shield className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-[#2d8efa]" />
            OUR COMMITMENT
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 font-serif">
            Serving with <span className="text-[#ea2849]">Compassion</span>
          </h2>

          <div className="w-16 sm:w-20 md:w-24 h-0.5 bg-[#ea2849]/40 mx-auto"></div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 mb-10 sm:mb-12 md:mb-16 justify-items-center">

          {stats.map((stat, index) => (
            <div
              key={index}
              className={`w-full max-w-[320px] sm:max-w-[340px] md:max-w-[380px] bg-white rounded-xl shadow-md border border-gray-100 p-5 sm:p-6 md:p-8 transition-all duration-300 hover:shadow-xl hover:border-[#2d8efa]/40 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              
              {/* Icon + Value */}
              <div className="flex items-start justify-between mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#2d8efa]/10 rounded-lg flex items-center justify-center text-[#2d8efa]">
                  {stat.icon}
                </div>

                <div className="text-right">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                    {stat.value}
                    <span className="text-lg sm:text-xl ml-1">{stat.suffix}</span>
                  </div>
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-[#ea2849] mb-2">{stat.label}</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{stat.description}</p>

              <div className="mt-4 sm:mt-6 h-px bg-[#2d8efa]/20"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="inline-flex items-center px-4 sm:px-6 md:px-8 lg:px-10 py-2 sm:py-3 md:py-4 bg-[#ea2849]/10 text-[#ea2849] rounded-full text-sm sm:text-base md:text-lg">
            <Users className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 mr-2 sm:mr-3" />
            <span className="hidden sm:inline">Trusted by thousands of families nationwide</span>
            <span className="sm:hidden">Trusted by families nationwide</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default StatsBar;