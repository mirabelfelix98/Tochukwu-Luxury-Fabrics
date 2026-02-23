import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const CTA = () => {
  return (
    <section id="contact" className="py-32 bg-rich-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gold-500/5"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-gold-500 tracking-[0.2em] uppercase text-sm font-medium"
        >
          The Invitation
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-serif text-white mt-6 mb-8"
        >
          Choose the fabric that speaks for you.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          You have a choice. You can stick with what you’ve been doing—second-guessing, adjusting sleeves, worrying about photos. Or you can step into a reliable solution.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a 
            href="https://tally.so/r/jayX5J"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gold-500 text-rich-black px-10 py-5 text-lg font-medium tracking-wide hover:bg-gold-400 transition-colors"
          >
            Browse Our Collection Now <ArrowRight size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
