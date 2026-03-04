import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1594938298603-c8148c4729d7?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Fabric Texture" 
          className="w-full h-full object-cover opacity-40"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-rich-black/60 via-rich-black/40 to-rich-black"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
        <motion.p 
          id="mirror-writeup"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ 
            opacity: 1, 
            y: 0,
            scale: [1, 1.05, 1],
            boxShadow: [
              "0px 0px 0px rgba(234, 179, 8, 0)",
              "0px 0px 20px rgba(234, 179, 8, 0.6)",
              "0px 0px 0px rgba(234, 179, 8, 0)"
            ]
          }}
          viewport={{ once: true }}
          transition={{ 
            opacity: { duration: 0.5 },
            y: { duration: 0.5 },
            scale: {
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: 0.5
            },
            boxShadow: {
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: 0.5
            }
          }}
          className="bg-gold-500 text-rich-black font-bold py-2 px-4 md:py-3 md:px-6 rounded-full inline-block tracking-normal md:tracking-wider uppercase text-[10px] md:text-sm mb-8 whitespace-nowrap"
        >
          Warning: This fabric will make people stop and stare.
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif leading-tight mb-8 text-white"
        >
          Why search the world for <span className="text-gold-400">premium Senator materials</span> when we already <span className="text-gold-400">did it for you?</span>
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4 justify-center items-center mt-12"
        >
          <a 
            href="https://tally.so/r/jayX5J"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold-500 text-rich-black px-8 py-4 text-lg font-medium tracking-wide hover:bg-gold-400 transition-colors flex items-center gap-2 w-full md:w-auto justify-center"
          >
            Browse Collection <ArrowRight size={20} />
          </a>
          <a 
            href="#about"
            className="border border-gold-500/30 text-gold-400 px-8 py-4 text-lg font-medium tracking-wide hover:bg-gold-500/10 transition-colors w-full md:w-auto justify-center"
          >
            Our Story
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 relative z-10"
        >
          <img 
            src="https://i.ibb.co/xShMHCQ6/In-Shot-20260218-154606245.jpg" 
            alt="Tochukwu Luxury Style" 
            className="w-full max-w-lg mx-auto rounded-2xl shadow-2xl border border-white/10"
            loading="eager"
            fetchPriority="high"
            width="512"
            height="512"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
