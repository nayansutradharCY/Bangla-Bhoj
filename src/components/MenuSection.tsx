import React, { useState } from 'react';
import { MENU_ITEMS } from '../data/menu';
import { MenuItem } from '../types';
import { ShoppingBag, MessageCircle, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { motion, AnimatePresence } from 'motion/react';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    'All',
    'Thalis',
    'Seafood',
    'Chicken',
    'Starters',
    'Bengali Classics',
    'Desserts',
    'Beverages',
    'Other',
  ];

  const filteredItems = activeCategory === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 bg-orange-100 text-[#EA580C] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
          <Sparkles className="w-4 h-4" />
          <span>Culinary Masterpieces</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1E1E1E] tracking-tight mb-4">
          Choose & <span className="text-[#EA580C]">Enjoy</span>
        </h2>
        <p className="text-gray-600 text-base sm:text-lg">
          Browse our extensive selection of authentic Bengali dishes, seafood delicacies, and royal treats.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
              activeCategory === cat
                ? 'bg-[#EA580C] text-white shadow-lg shadow-orange-500/30 scale-105'
                : 'bg-white text-gray-700 hover:bg-orange-50 border border-orange-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence>
          {filteredItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={item.id}
              className="bg-white rounded-[24px] overflow-hidden shadow-md hover:shadow-xl transition-all border border-orange-100 flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-orange-50">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {item.badge && (
                    <span className="absolute top-3 right-3 bg-[#EA580C] text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                      {item.badge}
                    </span>
                  )}
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-[#EA580C] px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                    {item.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1E1E1E] mb-2">{item.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{item.description}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0 flex items-center gap-3">
                <button
                  onClick={() => onAddToCart(item)}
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
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
