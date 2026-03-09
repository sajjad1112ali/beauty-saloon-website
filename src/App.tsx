import Navigation from './components/Navigation';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Treatments from './components/Treatments';
import MobileServices from './components/MobileServices';
import Stats from './components/Stats';
import Pricing from './components/Pricing';
import Booking from './components/Booking';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <WhyChooseUs />
      <Services />
      <Testimonials />
      <Treatments />
      <MobileServices />
      <Stats />
      <Pricing />
      <Booking />
      <Footer />
    </div>
  );
}

export default App;
