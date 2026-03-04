import { useState } from 'react';
import { motion } from 'motion/react';

const initialProducts = [
  {
    id: 1,
    name: "ROYAL BLUE",
    price: "₦45,000",
    image: "https://i.ibb.co/YBZkZ2Qy/1723759224331.jpg"
  },
  {
    id: 2,
    name: "Desert Brown fabric",
    price: "₦40,000",
    image: "https://i.ibb.co/wZTW1dVw/11391493-7-jpegaba4c12c0307ac56aedf5e7b2dadf69b.jpg"
  },
  {
    id: 3,
    name: "Emerald Executive",
    price: "₦50,000",
    image: "https://i.ibb.co/hxjBjxs7/IMG-20260213-WA0065.jpg"
  },
  {
    id: 4,
    name: "White with grey/blue stripes (top), Dark grey with lighter grey stripes (middle), Navy blue with white stripes (bottom)",
    price: "₦55,000",
    image: "https://i.ibb.co/xtsqQddt/IMG-20260213-WA0064.jpg"
  }
];

const additionalImages = [
  "https://i.ibb.co/dwv32D4s/IMG-20260222-WA0016.jpg",
  "https://i.ibb.co/SDTSHQ0S/IMG-20260222-WA0021.jpg",
  "https://i.ibb.co/7xzBQy4t/IMG-20260222-WA0018.jpg",
  "https://i.ibb.co/wq2z967/IMG-20260222-WA0020.jpg",
  "https://i.ibb.co/xSfw4JCS/IMG-20260222-WA0033.jpg",
  "https://i.ibb.co/rGs3pnC8/IMG-20260222-WA0055.jpg",
  "https://i.ibb.co/cXYFCMvw/IMG-20260222-WA0094.jpg",
  "https://i.ibb.co/Xfv50RpD/IMG-20260222-WA0064.jpg",
  "https://i.ibb.co/39fRY47B/IMG-20260222-WA0088.jpg",
  "https://i.ibb.co/xq000QGs/IMG-20260222-WA0083.jpg",
  "https://i.ibb.co/9Hmpyk7K/IMG-20260222-WA0036.jpg",
  "https://i.ibb.co/x8dGzPrj/IMG-20260222-WA0023.jpg",
  "https://i.ibb.co/9Hcyp9WL/IMG-20260222-WA0017.jpg",
  "https://i.ibb.co/TDX8qPBt/IMG-20260222-WA0019.jpg",
  "https://i.ibb.co/ccPZG4qS/IMG-20260222-WA0086.jpg",
  "https://i.ibb.co/xqVPNGFY/IMG-20260222-WA0052.jpg",
  "https://i.ibb.co/VpYfh58m/IMG-20260222-WA0081.jpg",
  "https://i.ibb.co/v6MW328T/IMG-20260222-WA0041.jpg",
  "https://i.ibb.co/twy00VZF/IMG-20260222-WA0024.jpg",
  "https://i.ibb.co/8hwBFPy/IMG-20260222-WA0029.jpg",
  "https://i.ibb.co/SX1PCj76/IMG-20260222-WA0034.jpg",
  "https://i.ibb.co/rRnB6D9p/IMG-20260222-WA0085.jpg",
  "https://i.ibb.co/HpVWPW4r/IMG-20260222-WA0037.jpg",
  "https://i.ibb.co/1Y7d11vP/IMG-20260222-WA0061.jpg",
  "https://i.ibb.co/27CtGJVN/IMG-20260222-WA0070.jpg",
  "https://i.ibb.co/8DMsWB6j/IMG-20260222-WA0091.jpg",
  "https://i.ibb.co/n8rkxjtJ/IMG-20260222-WA0074.jpg",
  "https://i.ibb.co/x8dp6Zwv/IMG-20260222-WA0089.jpg",
  "https://i.ibb.co/kk1pmXn/IMG-20260222-WA0066.jpg",
  "https://i.ibb.co/pBfcVCfN/IMG-20260222-WA0026.jpg",
  "https://i.ibb.co/NdLHzddY/IMG-20260222-WA0027.jpg",
  "https://i.ibb.co/jPMKm8zm/IMG-20260222-WA0093.jpg",
  "https://i.ibb.co/bgD2NzPW/IMG-20260222-WA0054.jpg",
  "https://i.ibb.co/1DSc90Z/IMG-20260222-WA0077.jpg",
  "https://i.ibb.co/bgv9nL4f/IMG-20260222-WA0101.jpg",
  "https://i.ibb.co/8gVLZXVW/IMG-20260222-WA0046.jpg",
  "https://i.ibb.co/jvxBgrQx/IMG-20260222-WA0039.jpg",
  "https://i.ibb.co/yB6vrgdH/IMG-20260222-WA0045.jpg",
  "https://i.ibb.co/QjTNKTB1/IMG-20260222-WA0078.jpg",
  "https://i.ibb.co/1GJmYp21/IMG-20260222-WA0042.jpg",
  "https://i.ibb.co/VWqcQNVp/IMG-20260222-WA0047.jpg",
  "https://i.ibb.co/39th2zdC/IMG-20260222-WA0035.jpg",
  "https://i.ibb.co/0jMNGbRT/IMG-20260222-WA0063.jpg",
  "https://i.ibb.co/TBKyNYPs/IMG-20260222-WA0031.jpg",
  "https://i.ibb.co/GLtwtWC/IMG-20260222-WA0050.jpg",
  "https://i.ibb.co/tMg1CLWk/IMG-20260222-WA0073.jpg",
  "https://i.ibb.co/9myGvW9x/IMG-20260222-WA0049.jpg",
  "https://i.ibb.co/wN8zB4xM/IMG-20260222-WA0043.jpg",
  "https://i.ibb.co/k2Gxs0ZZ/IMG-20260222-WA0068.jpg",
  "https://i.ibb.co/N2nWyX5v/IMG-20260222-WA0079.jpg",
  "https://i.ibb.co/8Lqp62xW/IMG-20260222-WA0069.jpg",
  "https://i.ibb.co/B5Gv7pGY/IMG-20260222-WA0032.jpg",
  "https://i.ibb.co/G35Dtd2Z/IMG-20260222-WA0028.jpg",
  "https://i.ibb.co/yrQ21Vd/IMG-20260222-WA0060.jpg",
  "https://i.ibb.co/cSQtfpGL/IMG-20260222-WA0062.jpg",
  "https://i.ibb.co/q3fHGZB4/IMG-20260222-WA0067.jpg",
  "https://i.ibb.co/qLjBw3j5/IMG-20260222-WA0098.jpg"
];

const allProducts = [
  ...initialProducts,
  ...additionalImages.map((img, index) => ({
    id: initialProducts.length + index + 1,
    name: "Premium Senator Fabric",
    price: "Contact for Price",
    image: img
  }))
];

const Collection = () => {
  const [visibleCount, setVisibleCount] = useState(4);
  const visibleProducts = allProducts.slice(0, visibleCount);
  const hasMore = visibleCount < allProducts.length;

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + 12, allProducts.length));
  };

  return (
    <section id="collection" className="py-24 bg-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-gold-500 tracking-[0.2em] uppercase text-sm font-medium">The Vehicle</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mt-4">Tochukwu Luxury Fabrics</h2>
            <div className="text-gray-400 mt-4 max-w-xl space-y-4">
              <p>That’s where Tochukwu Luxury Fabrics comes in.</p>
              <p>We source our Senator materials directly from top global markets, selecting only pieces that meet strict standards of luxury, texture, and durability.</p>
              <p>Whether it’s for weddings, church events, political gatherings, or everyday elegance, our fabrics are designed to help you:</p>
              <ul className="list-disc pl-5 space-y-1 marker:text-gold-500">
                <li>Look confident without saying a word</li>
                <li>Command subtle authority in every room</li>
                <li>Avoid the disappointment of cheap or fake material</li>
                <li>Give your tailor the perfect fabric to create a clean, professional finish</li>
              </ul>
              <p>We are not just selling cloth. We are helping you align your appearance with your success, giving you a wardrobe that reflects your status, taste, and growth.</p>
            </div>
          </motion.div>
          
          {/* Desktop Load More Button (Initial) */}
          {hasMore && (
            <motion.button 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.2 }}
              onClick={handleLoadMore}
              className="hidden md:block text-gold-400 border-b border-gold-400 pb-1 hover:text-white hover:border-white transition-colors mt-8 md:mt-0"
            >
              View More Catalogue
            </motion.button>
          )}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {visibleProducts.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: (index % 4) * 0.1 }}
              whileHover={{ y: -5 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden bg-rich-black mb-4 relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  loading="lazy"
                  width="300"
                  height="400"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
              </div>
              <h3 className="text-xl font-serif text-white group-hover:text-gold-400 transition-colors">{product.name}</h3>
            </motion.div>
          ))}
        </div>

        {/* Mobile Load More Button */}
        {hasMore && (
          <div className="mt-12 text-center md:hidden">
            <button 
              onClick={handleLoadMore}
              className="text-gold-400 border-b border-gold-400 pb-1 hover:text-white hover:border-white transition-colors"
            >
              View More Catalogue
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Collection;
