import { useEffect } from 'react';
import { motion } from 'motion/react';

const OrderForm = () => {
  useEffect(() => {
    // Tally embed script
    const d = document;
    const w = "https://tally.so/widgets/embed.js";
    const v = () => {
      if (typeof (window as any).Tally !== "undefined") {
        (window as any).Tally.loadEmbeds();
      } else {
        d.querySelectorAll("iframe[data-tally-src]:not([src])").forEach((e: any) => {
          e.src = e.dataset.tallySrc;
        });
      }
    };

    if (typeof (window as any).Tally !== "undefined") {
      v();
    } else if (d.querySelector(`script[src="${w}"]`) === null) {
      const s = d.createElement("script");
      s.src = w;
      s.onload = v;
      s.onerror = v;
      d.body.appendChild(s);
    }
  }, []);

  return (
    <section id="order-form" className="py-24 bg-rich-black relative">
      <div className="absolute inset-0 bg-gold-500/5 pointer-events-none"></div>
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="text-gold-500 tracking-[0.2em] uppercase text-sm font-medium"
          >
            Place Your Order
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl font-serif text-white mt-4"
          >
            Secure Your Fabric
          </motion.h2>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-charcoal p-4 md:p-8 rounded-xl border border-white/10 shadow-2xl"
        >
          <iframe 
            data-tally-src="https://tally.so/embed/jayX5J?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1" 
            loading="lazy" 
            width="100%" 
            height="500" 
            frameBorder="0" 
            marginHeight={0} 
            marginWidth={0} 
            title="Order Form"
            className="w-full"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};

export default OrderForm;
