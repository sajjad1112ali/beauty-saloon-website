import { Home, Briefcase, Heart, Users, Sparkles } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const MobileServices = () => {
  const [ref, isVisible] = useScrollAnimation();
  const locations = [
    { icon: Home, text: 'Your home' },
    { icon: Briefcase, text: 'Your office' },
    { icon: Heart, text: 'Weddings and events' },
    { icon: Users, text: 'Private gatherings' },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-300 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md mb-6">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-gray-700">Convenience Redefined</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Beauty Anywhere, Anytime
            </h2>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We understand that life can be busy. That's why we bring professional beauty services directly to you.
            </p>

            <p className="text-lg text-gray-700 mb-6">
              Our mobile beauty team provides salon-quality treatments at:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {locations.map((location, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-3 p-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-700 transform hover:-translate-y-1 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <location.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-medium text-gray-800">{location.text}</span>
                </div>
              ))}
            </div>

            <p className="text-gray-600 leading-relaxed bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-purple-100">
              Enjoy the same professional care, premium products, and relaxing experience — without leaving your location.
            </p>
          </div>

          <div className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`} style={{ transitionDelay: '200ms' }}>
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-500">
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-xl">
                <Sparkles className="w-10 h-10 text-white animate-pulse" />
              </div>

              <div className="space-y-6">
                <div className={`flex items-start space-x-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`} style={{ transitionDelay: '300ms' }}>
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Book Your Service</h4>
                    <p className="text-sm text-gray-600">Choose your preferred treatment and time</p>
                  </div>
                </div>

                <div className={`flex items-start space-x-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`} style={{ transitionDelay: '400ms' }}>
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">We Come to You</h4>
                    <p className="text-sm text-gray-600">Our team arrives with all equipment and products</p>
                  </div>
                </div>

                <div className={`flex items-start space-x-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`} style={{ transitionDelay: '500ms' }}>
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Relax & Enjoy</h4>
                    <p className="text-sm text-gray-600">Experience salon-quality service in your space</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileServices;
