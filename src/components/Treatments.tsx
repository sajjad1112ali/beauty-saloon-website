import { Droplets, Clock, Scissors, Wind, Sparkles } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Treatments = () => {
  const [ref, isVisible] = useScrollAnimation();
  const treatments = [
    {
      icon: Droplets,
      title: 'Luxury Hydrating Facial',
      description: 'A deep cleansing and hydration treatment that nourishes the skin, improves texture, and restores natural radiance.',
      color: 'from-blue-400 to-cyan-400',
    },
    {
      icon: Clock,
      title: 'Anti-Aging Skin Therapy',
      description: 'Using advanced skincare techniques and premium products, this treatment helps reduce fine lines and promotes youthful skin.',
      color: 'from-purple-400 to-pink-400',
    },
    {
      icon: Scissors,
      title: 'Premium Hair Repair Treatment',
      description: 'Specialized hair therapy that strengthens damaged hair, restores shine, and improves hair health.',
      color: 'from-rose-400 to-orange-400',
    },
    {
      icon: Wind,
      title: 'Relax & Renew Body Therapy',
      description: 'A combination of massage and aromatherapy designed to relieve tension and restore balance.',
      color: 'from-green-400 to-teal-400',
    },
  ];

  return (
    <section id="treatments" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-rose-50 to-pink-50 rounded-full shadow-md mb-6 border border-rose-100">
            <Sparkles className="w-4 h-4 text-rose-500" />
            <span className="text-sm font-medium text-gray-700">Exclusive Treatments</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Signature Beauty Treatments
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our salon offers exclusive treatments designed to deliver visible results and lasting beauty.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {treatments.map((treatment, index) => (
            <div
              key={index}
              className={`group relative bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-1 border border-gray-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start space-x-6">
                <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${treatment.color} rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  <treatment.icon className="w-8 h-8 text-white" />
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-rose-600 transition-colors duration-300">
                    {treatment.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {treatment.description}
                  </p>
                </div>
              </div>

              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <Sparkles className="w-6 h-6 text-rose-400 animate-pulse" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-gray-600 max-w-3xl mx-auto bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-2xl border border-rose-100">
            Our treatments are carefully customized to suit your skin type, hair condition, and beauty goals.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Treatments;
