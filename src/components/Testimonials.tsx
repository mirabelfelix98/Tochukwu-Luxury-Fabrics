import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    text: "I used to struggle with ordinary fabric. Now I arrive at events effortlessly commanding attention. The compliments haven't stopped.",
    author: "Chief Emeka O.",
    role: "Business Owner"
  },
  {
    text: "My tailor actually thanked me for bringing this material. He said it was a joy to cut and sew. The finish is impeccable.",
    author: "Pastor David A.",
    role: "Clergy"
  },
  {
    text: "Peace of mind. That's what I bought. I never second-guess the quality anymore. I know I look good.",
    author: "Tunde B.",
    role: "Entrepreneur"
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-rich-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="text-gold-500 tracking-[0.2em] uppercase text-sm font-medium"
          >
            The Proof
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl font-serif text-white mt-4"
          >
            Social Evidence
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-charcoal p-8 border border-white/5 hover:border-gold-500/30 transition-colors"
            >
              <div className="flex gap-1 text-gold-500 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-300 mb-8 leading-relaxed italic">"{item.text}"</p>
              <div>
                <p className="text-white font-serif text-lg">{item.author}</p>
                <p className="text-gold-500/70 text-sm uppercase tracking-wider">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
