import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag, ArrowRight } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'HOME', href: '#mirror-writeup' },
    { name: 'COLLECTION', href: '#collection' },
    { name: 'ABOUT', href: '#about' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <>
      {/* Fixed Header */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-rich-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-2xl md:text-3xl font-serif tracking-wider text-gold-400 font-bold">
            TOCHUKWU
          </a>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsOpen(true)}
              className="text-white hover:text-gold-400 transition-colors"
            >
              <Menu size={32} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </nav>

      {/* Full Screen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-[60] bg-rich-black flex flex-col"
          >
            {/* Header within Menu */}
            <div className="px-6 py-6 flex justify-between items-center">
              <span className="text-2xl md:text-3xl font-serif tracking-wider text-gold-400 font-bold">
                TOCHUKWU
              </span>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-gold-400 transition-colors"
              >
                <X size={32} strokeWidth={1.5} />
              </button>
            </div>

            {/* Menu Items */}
            <div className="flex-1 flex flex-col justify-center items-center gap-8 md:gap-10">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xl md:text-2xl tracking-[0.2em] text-white hover:text-gold-400 transition-colors font-light"
                >
                  {item.name}
                </a>
              ))}

              <div className="mt-8 w-full max-w-xs px-6">
                <a 
                  href="#collection"
                  onClick={() => setIsOpen(false)}
                  className="block w-full bg-gold-500 text-rich-black py-4 px-8 text-lg font-medium tracking-wide hover:bg-gold-400 transition-colors text-center"
                >
                  Shop Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
