import { motion } from 'motion/react';

const Footer = () => {
  return (
    <footer className="bg-rich-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-serif text-gold-400 tracking-wider font-bold mb-6">TOCHUKWU</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              We are not just selling cloth. We are helping you align your appearance with your success, giving you a wardrobe that reflects your status, taste, and growth.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-white font-serif mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-gold-500 transition-colors">Home</a></li>
              <li><a href="#collection" className="hover:text-gold-500 transition-colors">Collection</a></li>
              <li><a href="#about" className="hover:text-gold-500 transition-colors">Our Story</a></li>
              <li><a href="#contact" className="hover:text-gold-500 transition-colors">Contact</a></li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-white font-serif mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>Lagos, Nigeria</li>
              <li>
                <a href="https://wa.me/2348088415691" target="_blank" rel="noopener noreferrer" className="hover:text-gold-500 transition-colors flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                  </svg>
                  +234 808 841 5691
                </a>
              </li>
              <li>
                <a href="mailto:tochukwufrancis0086@gmail.com" className="hover:text-gold-500 transition-colors flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555ZM0 4.697v7.104l5.803-3.558L0 4.697ZM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586l-1.239-.757Zm3.436-.586L16 11.801V4.697l-5.803 3.546Z"/>
                  </svg>
                  tochukwufrancis0086@gmail.com
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-white font-serif mb-6">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-4">Subscribe for exclusive drops.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Thank you for subscribing!"); }} className="flex">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-transparent border-b border-white/20 py-2 text-white outline-none focus:border-gold-500 w-full placeholder:text-gray-600"
                required
              />
              <button type="submit" className="text-gold-500 uppercase text-xs tracking-widest ml-4 hover:text-white transition-colors cursor-pointer">
                Join
              </button>
            </form>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <p className="text-gray-600 text-xs text-center md:text-left">
            © {new Date().getFullYear()} Tochukwu Luxury Fabrics. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs italic text-center md:text-right max-w-md">
            "Imagine walking into your next event knowing you look exactly like your success level—confident, respected, and remembered."
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
