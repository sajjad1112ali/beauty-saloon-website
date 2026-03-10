import { Award, Heart, Sparkles, TrendingUp, DollarSign } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const WhyChooseUs = () => {
  const [ref, isVisible] = useScrollAnimation();
  const features = [
    {
      icon: Award,
      title: 'Expert Professionals',
      description: 'Our certified beauty specialists bring years of experience and creativity.',
    },
    {
      icon: Heart,
      title: 'Customer-Focused Care',
      description: 'Your comfort, preferences, and satisfaction are our top priorities.',
    },
    {
      icon: Sparkles,
      title: 'Premium Products',
      description: 'We use trusted, high-quality beauty and skincare brands.',
    },
    {
      icon: TrendingUp,
      title: 'Modern Techniques',
      description: 'Advanced equipment and the latest beauty trends ensure outstanding results.',
    },
    {
      icon: DollarSign,
      title: 'Affordable Luxury',
      description: 'Enjoy premium beauty services at competitive and transparent prices.',
    },
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Our Salon
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            At our salon, beauty is more than a service — it's an experience designed around you. We combine professional expertise, modern techniques, and a relaxing environment to ensure every visit leaves you feeling confident and refreshed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group relative p-8 bg-gradient-to-br from-white to-rose-50 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-700 border border-rose-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>

              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-rose-600 transition-colors duration-300">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <Sparkles className="w-5 h-5 text-rose-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
