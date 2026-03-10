import { Scissors, Palette, Flower2, Hand, Sparkles, Heart } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Services = () => {
  const [ref, isVisible] = useScrollAnimation();
  const services = [
    {
      icon: Scissors,
      title: 'Hair Styling & Haircuts',
      description: 'From trendy cuts to classic styles, our professional stylists create looks that perfectly suit your personality and lifestyle.',
      gradient: 'from-rose-500 to-pink-500',
    },
    {
      icon: Palette,
      title: 'Professional Makeup',
      description: "Whether it's a wedding, party, or special event, our makeup artists deliver flawless, long-lasting looks tailored to your features.",
      gradient: 'from-pink-500 to-purple-500',
    },
    {
      icon: Flower2,
      title: 'Facials & Skincare',
      description: 'Rejuvenate your skin with customized facials that cleanse, hydrate, and restore your natural glow.',
      gradient: 'from-purple-500 to-indigo-500',
    },
    {
      icon: Heart,
      title: 'Relaxing Massage',
      description: 'Relax your body and mind with therapeutic massages that reduce stress and improve overall wellness.',
      gradient: 'from-rose-500 to-red-500',
    },
    {
      icon: Hand,
      title: 'Manicure & Pedicure',
      description: 'Pamper your hands and feet with treatments that leave them looking polished, healthy, and beautiful.',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      icon: Sparkles,
      title: 'Bridal Beauty Packages',
      description: 'Our bridal services ensure you look radiant and confident on your most important day.',
      gradient: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-rose-50 to-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white rounded-full shadow-md mb-6">
            <Sparkles className="w-4 h-4 text-rose-500" />
            <span className="text-sm font-medium text-gray-700">Our Expertise</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Beauty Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer a complete range of beauty treatments designed to enhance your natural beauty and boost your confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient}`}></div>

              <div className="p-8">
                <div className={`w-14 h-14 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-rose-600 transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-rose-500 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
