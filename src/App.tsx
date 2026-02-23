import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import MidCTA from './components/MidCTA';
import Collection from './components/Collection';
import Testimonials from './components/Testimonials';
import Bonuses from './components/Bonuses';
import CTA from './components/CTA';
import OrderForm from './components/OrderForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-rich-black min-h-screen text-white selection:bg-gold-500 selection:text-rich-black">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <MidCTA />
      <Collection />
      <Testimonials />
      <Bonuses />
      <CTA />
      <OrderForm />
      <Footer />
    </div>
  );
}
