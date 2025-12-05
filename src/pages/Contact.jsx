import React, { useState, useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, ChevronDown, Send, User, MessageSquare, PhoneCall } from 'lucide-react';

export default function ContactPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => window.scrollTo(0, 0), []);

  const contactInfo = [
    {
      icon: PhoneCall,
      title: '24/7 Support Line',
      detail: '+91 9211975057',
      color: 'from-[#ea2849] to-[#d61334]'
    },
    {
      icon: Mail,
      title: 'Email Support',
      detail: 'info@vinayambulance.in',
      color: 'from-[#ea2849] to-[#d61334]'
    },
    {
      icon: MapPin,
      title: 'Our Location',
      detail: 'Gate no 2,Ajnara daffodil near felix Hospital Road,Paras Tiered,Sec-137,Noida,UP',
      color: 'from-[#ea2849] to-[#d61334]'
    }
  ];

 const faqs = [
  {
    question: "What sizes of dead body freezer boxes are available?",
    answer:
      "We offer 4ft, 6ft, and 7ft dead body freezer boxes suitable for homes, hospitals, and transportation. Each unit is equipped to maintain stable low temperatures for preservation."
  },
  {
    question: "How fast can you deliver a freezer box in Noida and NCR?",
    answer:
      "We provide express delivery within 30–60 minutes across Noida, Greater Noida, Delhi, and NCR. Emergency freezer box delivery is available 24/7."
  },
  {
    question: "What services are included in the freezer box rental?",
    answer:
      "Freezer box rental includes doorstep delivery, professional installation, temperature setup, on-call monitoring, and timely pickup. No hidden charges are applied."
  },
  {
    question: "Do you provide freezer box services outside Noida and Greater Noida?",
    answer:
      "Yes, we serve the entire Delhi NCR region including Noida, Greater Noida, Ghaziabad, Gurugram, Faridabad, and nearby cities."
  },
  {
    question: "What temperature do your dead body freezer boxes maintain?",
    answer:
      "Our freezer boxes maintain a consistent temperature between -10°C to -25°C, ensuring proper preservation with digital temperature control and safety alerts."
  },
  {
    question: "Are the freezer boxes cleaned and sanitized before delivery?",
    answer:
      "Absolutely. Every freezer box is thoroughly sanitized using hospital-grade disinfectants to ensure complete hygiene and safety before each rental."
  },
  {
    question: "What payment methods do you support?",
    answer:
      "We accept UPI, cash, credit/debit cards, net banking, and direct bank transfers for your convenience."
  },
  {
    question: "What is the minimum rental duration for the freezer box?",
    answer:
      "The minimum rental period starts at 24 hours, with flexible long-term and short-term rental plans available as per your requirement."
  }
];


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost/vinay ambulance/backend/send-mail.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      console.log("Contact form response:", data);

      if (data.success) {
        alert("✅ Message sent successfully! We'll get back to you soon.");
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        alert("❌ Failed to send message: " + data.message);
      }
    } catch (error) {
      console.error("Contact form submission error:", error);
      alert("⚠️ Something went wrong. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden text-white mt-15 h-80 sm:h-96 md:h-[450px] lg:h-[500px]">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/Vinay banner/Contact us.png')" }}>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/95 via-gray-900/70 to-transparent"></div>
        </div>

        <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
          <div className="w-full text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-serif drop-shadow-lg">Contact Us</h1>
            <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto mb-8 sm:mb-10 drop-shadow px-4">We're Here to Help—Contact Us Anytime</p>
          </div>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div key={index} className={`group bg-gradient-to-br from-white to-gray-50 rounded-2xl sm:rounded-3xl shadow-lg p-6 sm:p-8 hover:-translate-y-3 transition-all border border-gray-100 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: `${index * 100}ms` }}>
                <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${info.color} rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6`}>
                  <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg sm:text-xl text-[#2d8efa] mb-2 sm:mb-3">{info.title}</h3>
                <p className="text-sm sm:text-base font-semibold text-gray-800 mb-1 sm:mb-2">{info.detail}</p>
                <p className="text-xs sm:text-sm text-gray-600">{info.subdDetail}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Contact Form and Map */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Form */}
          <div className={`bg-gradient-to-br from-white to-gray-50 rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl p-6 sm:p-8 lg:p-10 border border-gray-100 transition-all ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#ea2849] mb-2 sm:mb-3">Send Us a Message</h2>
            <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base">We'll respond within 24 hours</p>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1 sm:mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-3.5 bg-white border-2 border-gray-200 rounded-lg sm:rounded-xl text-sm sm:text-base" placeholder="Enter your name" />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1 sm:mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-3.5 bg-white border-2 border-gray-200 rounded-lg sm:rounded-xl text-sm sm:text-base" placeholder="your.email@example.com" />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1 sm:mb-2">Phone Number</label>
                <div className="relative">
                  <PhoneCall className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-3.5 bg-white border-2 border-gray-200 rounded-lg sm:rounded-xl text-sm sm:text-base" placeholder="+91 9999999999" />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1 sm:mb-2">Subject</label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                  <input type="text" name="subject" value={formData.subject} onChange={handleInputChange} className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-3.5 bg-white border-2 border-gray-200 rounded-lg sm:rounded-xl text-sm sm:text-base" placeholder="What can we help you with?" />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1 sm:mb-2">Message</label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 sm:left-4 top-3 sm:top-4 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                  <textarea name="message" value={formData.message} onChange={handleInputChange} rows="4" className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-3.5 bg-white border-2 border-gray-200 rounded-lg sm:rounded-xl resize-none text-sm sm:text-base" placeholder="Please describe your requirements..."></textarea>
                </div>
              </div>

              <button type="submit" className="w-full bg-[#ea2849] text-white py-3 sm:py-4 px-4 sm:px-6 rounded-lg sm:rounded-xl font-semibold hover:from-black hover:to-gray-900 transition-all flex items-center justify-center gap-2 text-sm sm:text-base">
                <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                Send Message
              </button>
            </form>
          </div>

          {/* Map */}
          <div className={`bg-gradient-to-br from-white to-gray-50 rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl overflow-hidden border border-gray-100 transition-all ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="p-4 sm:p-6 bg-[#ea2849]">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-2">Visit Our Office</h3>
              <p className="text-gray-300 text-xs sm:text-sm">Galaxy Diamond Plaza, Sector-4, Greater Noida</p>
            </div>
            <div className="h-64 sm:h-80 md:h-96 lg:h-full min-h-[300px]">
              <iframe title="Vinay Funeral & cremation service" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.09070891317!2d77.4062532242174!3d28.506918489776222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce9004a9ea95d%3A0xec5afed2cddd4812!2sAjnara%20Daffodil%20Gate%20no.%202!5e0!3m2!1sen!2sin!4v1764942178957!5m2!1sen!2sin" className="w-full h-full grayscale hover:grayscale-0 transition-all"></iframe>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className={`text-center mb-8 sm:mb-12 md:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 font-serif">Frequently Asked <span className='text-[#ea2849]'>Questions</span></h2>
          <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">Everything you need to know about our freezer box rental services</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {faqs.map((faq, index) => (
            <div key={index} className={`bg-gradient-to-br from-white to-gray-50 rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 transition-all ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: `${index * 50}ms` }}>
              <button className="w-full p-4 sm:p-6 text-left flex justify-between items-start gap-3 sm:gap-4" onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                <h3 className="font-bold text-base sm:text-lg text-gray-900 flex-1">{faq.question}</h3>
                <ChevronDown className={`w-5 h-5 sm:w-6 sm:h-6 text-gray-800 transition-transform flex-shrink-0 ${openFaq === index ? 'rotate-180' : ''}`} />
              </button>
              <div className={`px-4 sm:px-6 pb-4 sm:pb-6 text-gray-700 text-sm sm:text-base transition-all overflow-hidden ${openFaq === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>{faq.answer}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}