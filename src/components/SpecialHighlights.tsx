import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/images';
import { RESTAURANT_INFO } from '../data/restaurant';
import { motion } from 'motion/react';

export const SpecialHighlights: React.FC = () => {
  const miniCards = [
    { name: 'Fish Finger', image: IMAGES.vetkiFry, desc: 'Golden crunchy fish strips' },
    { name: 'Prawn Cutlet', image: IMAGES.prawnCurry, desc: 'Minced prawn delicacy' },
    { name: 'Vetki Fry', image: IMAGES.vetkiFry, desc: 'Crispy Bhetki fillet' },
  ];

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Visual Collage inspired by reference */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 relative"
        >
          <div className="relative rounded-[32px] overflow-hidden shadow-2xl aspect-[4/3] bg-orange-100">
            <img
              src={IMAGES.shorsheIlish}
              alt="Shorshe Ilish Signature"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <span className="bg-[#EA580C] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Chef's Signature
              </span>
              <h3 className="text-2xl font-bold mt-2">Shorshe Ilish & Daab Chingri</h3>
            </div>
          </div>

          {/* Mini Cards Row */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            {miniCards.map((card, idx) => (
              <div
                key={idx}
                className="bg-white p-3 rounded-2xl shadow-md border border-orange-100 hover:shadow-lg transition-shadow group text-center"
              >
                <div className="w-full aspect-square rounded-xl overflow-hidden mb-2 bg-orange-50">
                  <img
                    src={card.image}
                    alt={card.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h4 className="font-bold text-xs sm:text-sm text-[#1E1E1E] truncate">{card.name}</h4>
                <p className="text-[10px] text-gray-500 line-clamp-1">{card.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 bg-orange-100 text-[#EA580C] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Masterly Crafted Bengali Delicacies</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E1E1E] tracking-tight mb-6">
            Traditional Recipes, <span className="text-[#EA580C]">Royal Heritage</span>
          </h2>

          <p className="text-gray-600 text-base sm:text-lg mb-8 leading-relaxed">
            At Bangla Bhoj in Agartala, every dish tells a story of authentic Bengali culinary tradition. From the pungent aroma of mustard in our signature Shorshe Ilish to the delicate sweetness of tender coconut in Daab Chingri, we bring you the genuine taste of Bengal.
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white shadow-sm border border-orange-100">
              <div className="w-10 h-10 rounded-full bg-orange-100 text-[#EA580C] flex items-center justify-center font-bold shrink-0">
                01
              </div>
              <div>
                <h4 className="font-bold text-[#1E1E1E]">Fresh Local Catch</h4>
                <p className="text-sm text-gray-600">Sourced daily to ensure absolute freshness in every bite of fish curry and thali.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white shadow-sm border border-orange-100">
              <div className="w-10 h-10 rounded-full bg-orange-100 text-[#EA580C] flex items-center justify-center font-bold shrink-0">
                02
              </div>
              <div>
                <h4 className="font-bold text-[#1E1E1E]">Authentic Spices</h4>
                <p className="text-sm text-gray-600">Hand-ground traditional spices prepared following time-honored family recipes.</p>
              </div>
            </div>
          </div>

          <a
            href={RESTAURANT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#EA580C] to-[#F59E0B] text-white font-bold shadow-lg shadow-orange-500/20 hover:scale-105 transition-all"
          >
            <span>Order Signature Dishes</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
