import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const Solution = () => {
  return (
    <section className="py-24 bg-rich-black relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gold-500/5 blur-3xl rounded-full transform translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="text-gold-500 tracking-[0.2em] uppercase text-sm font-medium"
          >
            The Shift
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-white mt-4 mb-8"
          >
            A New Perspective
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="text-xl text-gray-300 leading-relaxed"
          >
            What if you stopped thinking like a buyer looking for “fabric” and started thinking like a man investing in how the world sees him?
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="text-3xl font-serif text-white mb-6"
            >
              The Path to Presence
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="text-gray-400 mb-8 leading-relaxed"
            >
              The solution is simple: stop settling for fabric that fails after the first wash, fabric that struggles under your tailor’s scissors, fabric that fades or looks cheap in photos.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="text-gray-400 mb-8 leading-relaxed"
            >
              You need a method—a reliable way to always walk into any event confident that your outfit matches your level.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="text-gray-400 mb-8 leading-relaxed"
            >
              The method is not complicated. It’s about sourcing material that has been carefully chosen for quality, texture, and durability. Material that your tailor enjoys working with, and that keeps its premium look every time you wear it.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            <div className="absolute -inset-4 border border-gold-500/30 z-0 transform rotate-3"></div>
            <img 
              src="https://images.unsplash.com/photo-1550614000-4b9519e02a29?q=80&w=2062&auto=format&fit=crop" 
              alt="Premium Fabric Detail" 
              className="relative z-10 w-full h-auto shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              loading="lazy"
              width="500"
              height="400"
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Solution;
