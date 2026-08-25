import React from 'react';
import { Sparkles, ShoppingBag, MessageCircle } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import { MenuItem } from '../types';
import { RESTAURANT_INFO } from '../data/restaurant';
import { motion } from 'motion/react';

interface ThaliSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

export const ThaliSection: React.FC<ThaliSectionProps> = ({ onAddToCart }) => {
  const thalis = MENU_ITEMS.filter((item) => item.category === 'Thalis');

  return (
    <section id="thalis" className="py-20 bg-orange-50/50 rounded-[40px] my-12 border border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-[#EA580C] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Royal Feasts</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1E1E1E] tracking-tight mb-4">
            Royal Bengali <span className="text-[#EA580C]">Thalis</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            Immerse yourself in a complete culinary journey with our wholesome, masterfully curated traditional thalis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {thalis.map((thali, index) => (
            <motion.div
              key={thali.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-[24px] overflow-hidden shadow-lg shadow-orange-950/5 border border-orange-100 flex flex-col justify-between group hover:-translate-y-1 transition-all"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-orange-100">
                  <img
                    src={thali.image}
                    alt={thali.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {thali.badge && (
                    <span className="absolute top-3 right-3 bg-[#EA580C] text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                      {thali.badge}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1E1E1E] mb-2">{thali.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{thali.description}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0 flex items-center gap-3">
                <button
                  onClick={() => onAddToCart(thali)}
                  className="flex-1 py-3 px-4 rounded-xl bg-orange-50 text-[#EA580C] hover:bg-[#EA580C] hover:text-white font-bold text-sm transition-all flex items-center justify-center gap-2 border border-orange-200"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Plate</span>
                </button>
                <a
                  href={RESTAURANT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Order on WhatsApp"
                  className="p-3 rounded-xl bg-green-50 text-green-600 hover:bg-green-600 hover:text-white transition-all border border-green-200 flex items-center justify-center"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
