import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const MidCTA = () => {
  return (
    <section className="py-16 bg-gold-500 text-rich-black">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl md:text-3xl font-serif font-bold mb-2">Don't let another event pass you by.</h3>
          <p className="text-rich-black/80 font-medium">Upgrade your wardrobe with fabrics that command respect.</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <a 
            href="https://tally.so/r/jayX5J"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-rich-black text-gold-500 px-8 py-4 text-lg font-medium hover:bg-rich-black/90 transition-colors shadow-lg"
          >
            See Available Fabrics <ArrowRight size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default MidCTA;
