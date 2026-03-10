import { Award, Users, Briefcase, Trophy } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Stats = () => {
  const [ref, isVisible] = useScrollAnimation();
  const stats = [
    {
      icon: Award,
      value: '10+',
      label: 'Years Experience',
      description: 'Providing professional beauty services with passion and dedication.',
    },
    {
      icon: Users,
      value: '5,000+',
      label: 'Happy Clients',
      description: 'Thousands of satisfied customers who love our services.',
    },
    {
      icon: Briefcase,
      value: '2,500+',
      label: 'Projects Completed',
      description: 'From everyday beauty care to weddings and special events.',
    },
    {
      icon: Trophy,
      value: '5',
      label: 'Industry Awards',
      description: 'Recognition for excellence in beauty services and customer satisfaction.',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-rose-500 via-pink-500 to-purple-500 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Our Experience in Numbers
          </h2>
          <p className="text-xl text-white/90">
            We are proud of the trust our clients place in us and the results we deliver every day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`group text-center p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-700 transform hover:scale-105 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:shadow-2xl transform group-hover:rotate-12 transition-all duration-500">
                <stat.icon className="w-8 h-8 text-rose-500" />
              </div>

              <div className="text-5xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-xl font-semibold text-white/90 mb-3">{stat.label}</div>
              <p className="text-white/80 text-sm leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
