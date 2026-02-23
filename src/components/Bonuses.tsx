import { motion } from 'motion/react';
import { ShieldCheck, TrendingUp, Sparkles, Users, MessageCircle } from 'lucide-react';

const Bonuses = () => {
  const bonuses = [
    {
      icon: <TrendingUp className="w-8 h-8 text-gold-500" />,
      title: "Direct Import Advantage",
      description: "Exclusive access to premium Senator materials straight from global markets."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-gold-500" />,
      title: "Best Price Guarantee",
      description: "Luxury without overpaying; every naira counts."
    },
    {
      icon: <Sparkles className="w-8 h-8 text-gold-500" />,
      title: "Ever-Updating Collection",
      description: "First access to the newest, most exclusive designs."
    },
    {
      icon: <Users className="w-8 h-8 text-gold-500" />,
      title: "Bulk Purchase Benefits",
      description: "Special pricing for tailors, designers, and bulk buyers."
    },
    {
      icon: <MessageCircle className="w-8 h-8 text-gold-500" />,
      title: "Trusted After-Sales Support",
      description: "Questions? Guidance? We’re always a message away."
    }
  ];

  return (
    <section className="py-24 bg-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="text-gold-500 tracking-[0.2em] uppercase text-sm font-medium"
          >
            THE EDGE
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-white mt-4 mb-6"
          >
            (Your Bonuses)
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-400"
          >
            Buying through us gives you more than just fabric. You get:
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {bonuses.map((bonus, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-rich-black p-8 border border-white/5 hover:border-gold-500/30 transition-colors group"
            >
              <div className="mb-6 p-4 bg-gold-500/10 w-fit rounded-full group-hover:bg-gold-500/20 transition-colors">
                {bonus.icon}
              </div>
              <h3 className="text-xl font-serif text-white mb-3">{bonus.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {bonus.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-gold-400 italic text-lg font-medium border-l-2 border-gold-500 pl-6 py-2">
            "These bonuses are designed to remove risk, save money, and give you confidence in every order."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Bonuses;
