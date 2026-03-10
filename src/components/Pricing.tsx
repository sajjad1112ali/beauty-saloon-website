import { Scissors, Sparkles, Palette, Hand, Heart, Phone } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Pricing = () => {
  const [ref, isVisible] = useScrollAnimation();
  const services = [
    {
      icon: Scissors,
      name: 'Haircut & Styling',
      price: '$25',
      gradient: 'from-rose-500 to-pink-500',
    },
    {
      icon: Sparkles,
      name: 'Facial Treatments',
      price: '$40',
      gradient: 'from-pink-500 to-purple-500',
    },
    {
      icon: Palette,
      name: 'Professional Makeup',
      price: '$60',
      gradient: 'from-purple-500 to-indigo-500',
    },
    {
      icon: Hand,
      name: 'Manicure & Pedicure',
      price: '$30',
      gradient: 'from-rose-500 to-red-500',
    },
    {
      icon: Heart,
      name: 'Massage Therapy',
      price: '$50',
      gradient: 'from-pink-500 to-rose-500',
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-rose-50 to-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Transparent & Affordable Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We believe beauty services should be accessible while maintaining the highest quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 border border-gray-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-md`}>
                <service.icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {service.name}
              </h3>

              <div className="flex items-baseline space-x-1">
                <span className="text-sm text-gray-500">Starting from</span>
                <span className={`text-3xl font-bold bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}>
                  {service.price}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-2xl"></div>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-rose-500 to-pink-500 p-8 rounded-2xl shadow-2xl text-center text-white">
            <Sparkles className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-3">Custom Packages Available</h3>
            <p className="text-white/90 mb-6 leading-relaxed">
              We also offer personalized packages for weddings, events, and regular beauty care. Contact us to create a package tailored to your needs.
            </p>
            <button className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-rose-600 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300">
              <Phone className="w-5 h-5" />
              <span>Contact Us for Custom Packages</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
