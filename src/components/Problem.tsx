import { motion } from 'motion/react';

const Problem = () => {
  return (
    <section id="about" className="py-24 bg-rich-black relative">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* The Problem Articulation */}
        <div className="mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="text-3xl md:text-4xl font-serif text-white mb-8 italic"
          >
            <span className="text-gold-500 not-italic block text-sm tracking-widest uppercase mb-2 font-sans">Problem Articulation</span>
            The Morning of the Event
          </motion.h2>
          <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              You wake up early, mentally preparing for the wedding, church program, or corporate event you’ve been looking forward to. You’ve got everything planned—your shoes, your watch, your hairstyle—but deep down, you feel a twinge of doubt.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              You think about the last time you bought fabric. You remember the disappointment. The texture wasn’t right. The color looked flat under the lights. Even your tailor struggled to make it sit well.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.4 }}
            >
              And now, another event is approaching. You don’t just want to look okay—you want to stand out. You want people to notice quietly, to nod in approval without saying a word. But you can’t shake the worry that the fabric you choose will make you look ordinary, blending in with the crowd while someone else walks in looking sharper, more refined, more “present.”
            </motion.p>
          </div>
        </div>

        {/* The Hidden Cost */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="order-2 md:order-1"
          >
            <img 
              src="https://i.ibb.co/YFH7C35T/Pink-Purple-Blue-Gradient-Modern-and-Cool-Podcast-Instagram-Post-16.png" 
              alt="Man adjusting suit cuff" 
              className="w-full h-[500px] object-cover rounded-sm"
              loading="lazy"
              width="400"
              height="500"
            />
          </motion.div>
          <div className="order-1 md:order-2">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="text-2xl md:text-3xl font-serif text-white mb-6"
            >
              <span className="text-gold-500 block text-sm tracking-widest uppercase mb-2 font-sans">The Hidden Cost</span>
              It’s Not Just Fabric
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="text-gray-400 mb-6 leading-relaxed"
            >
              It’s about how people see you—and how you see yourself. When your outfit doesn’t match your level, subtle things happen: people underestimate you, your presence feels muted, and even friends or colleagues notice that you’re not quite standing out.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="text-gray-400 leading-relaxed"
            >
              Every photo taken at the event becomes a reminder that you could have looked sharper. The cost isn’t just in naira—it’s confidence, social respect, and the sense of authority you want to carry every time you walk in.
            </motion.p>
          </div>
        </div>

        {/* The Invisible Wall */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-charcoal p-8 md:p-12 border-l-2 border-gold-500"
        >
          <h3 className="text-2xl font-serif text-white mb-4">The Invisible Wall</h3>
          <p className="text-gray-400 mb-6">
            You’ve tried before. Maybe you bought what sellers claimed was “premium imported” material. Or you went with cheaper alternatives thinking, “Tailor will balance am.”
          </p>
          <p className="text-gray-400">
            It didn’t work. The fabric faded, shrank, or felt flat. Why? Because the market is full of options—too many choices, too many exaggerations, and no clear guidance. You’re not lacking money—you’re lacking trust.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Problem;
