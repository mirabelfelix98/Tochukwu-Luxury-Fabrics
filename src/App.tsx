import { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

// Lazy load non-critical components
const Problem = lazy(() => import('./components/Problem'));
const Solution = lazy(() => import('./components/Solution'));
const MidCTA = lazy(() => import('./components/MidCTA'));
const Collection = lazy(() => import('./components/Collection'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Bonuses = lazy(() => import('./components/Bonuses'));
const CTA = lazy(() => import('./components/CTA'));
const OrderForm = lazy(() => import('./components/OrderForm'));
const Footer = lazy(() => import('./components/Footer'));

// Loading fallback
const LoadingFallback = () => (
  <div className="py-24 bg-rich-black flex justify-center items-center">
    <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

export default function App() {
  return (
    <div className="bg-rich-black min-h-screen text-white selection:bg-gold-500 selection:text-rich-black">
      <Navbar />
      <Hero />
      <Suspense fallback={<LoadingFallback />}>
        <Problem />
        <Solution />
        <MidCTA />
        <Collection />
        <Testimonials />
        <Bonuses />
        <CTA />
        <OrderForm />
        <Footer />
      </Suspense>
    </div>
  );
}
