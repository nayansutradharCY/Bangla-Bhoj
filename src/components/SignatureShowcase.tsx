import React from 'react';
import { Sparkles } from 'lucide-react';
import { IMAGES } from '../data/images';
import { motion } from 'motion/react';

export const SignatureShowcase: React.FC = () => {
  const signatures = [
    { name: 'Shorshe Ilish', desc: 'Pungent mustard Hilsa curry', image: IMAGES.shorsheIlish },
    { name: 'Bhetki Paturi', desc: 'Banana leaf wrapped Bhetki', image: IMAGES.bhetkiPaturi },
    { name: 'Daab Chingri', desc: 'Prawns cooked in tender coconut', image: IMAGES.daabChingri },
    { name: 'Chicken Kosha', desc: 'Caramelized onion slow roast', image: IMAGES.muttonCurry },
    { name: 'Prawn Curry', desc: 'Rich spiced prawn gravy', image: IMAGES.prawnCurry },
    { name: 'Chitol Peti', desc: 'Exquisite fish belly curry', image: IMAGES.bengaliFish },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-orange-50/50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-[#EA580C] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Editorial Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1E1E1E] tracking-tight mb-4">
            Signature <span className="text-[#EA580C]">Dishes</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            A visual feast of our most loved culinary masterpieces prepared with authentic Bengali passion.
          </p>
        </div>
      </div>

      <div className="flex overflow-x-auto pb-6 gap-6 px-4 sm:px-6 lg:px-8 snap-x scrollbar-none max-w-7xl mx-auto">
        {signatures.map((dish, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="snap-start shrink-0 w-[280px] sm:w-[320px] bg-white rounded-[24px] overflow-hidden shadow-lg border border-orange-100 group"
          >
            <div className="aspect-[4/3] overflow-hidden relative">
              <img
                src={dish.image}
                alt={dish.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="text-xl font-bold">{dish.name}</h3>
                <p className="text-xs text-orange-200 mt-0.5">{dish.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
