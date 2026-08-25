import React from 'react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { IMAGES } from '../data/images';
import { FoodVideoCard } from './FoodVideoCard';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-24 pb-20 md:pt-32 md:pb-28 bg-[#FFF7ED] text-[#1E1E1E] overflow-hidden min-h-[90vh] flex items-center">
      {/* Decorative background blur and arches */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#F59E0B] rounded-full opacity-10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[500px] h-[700px] bg-[#EA580C] rounded-t-[200px] z-0 opacity-90 hidden lg:block pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Editorial Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 bg-orange-100 text-[#EA580C] px-3.5 py-1.5 rounded-full w-fit border border-orange-200">
              <span className="text-xs font-bold uppercase tracking-wider">Authentic Agartala Cuisine</span>
            </div>

            <h2 className="text-[44px] sm:text-[64px] lg:text-[84px] leading-[0.95] font-black tracking-tighter text-[#1E1E1E]">
              Authentic <br />
              Bengali <br />
              <span className="text-[#EA580C] italic font-serif font-normal">Flavors</span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#1E1E1E]/70 max-w-md">
              {RESTAURANT_INFO.description}
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-4">
              <a
                href="#menu"
                className="flex items-center gap-3 bg-[#1E1E1E] text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider transition-transform active:scale-95 shadow-lg hover:bg-neutral-800"
              >
                <span>Explore Menu</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>

              <div className="flex flex-col">
                <span className="text-xs uppercase font-bold text-[#EA580C]">Order on WhatsApp</span>
                <a href={RESTAURANT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-lg font-mono font-bold hover:underline">
                  {RESTAURANT_INFO.phone}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Floating Visual Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative flex items-center justify-center min-h-[480px] sm:min-h-[540px]"
          >
            {/* Center Main Video Card */}
            <div className="relative z-20">
              <FoodVideoCard />
            </div>

            {/* Floating Top-Right Card (Shorshe Ilish) */}
            <div className="absolute right-0 sm:right-[-20px] top-[10%] w-48 h-48 bg-white rounded-3xl shadow-2xl p-4 rotate-12 z-35 border border-orange-100 hidden sm:block">
              <div className="w-full h-28 rounded-2xl overflow-hidden mb-2 bg-orange-50">
                <img src={IMAGES.shorsheIlish} alt="Shorshe Ilish" className="w-full h-full object-cover" />
              </div>
              <p className="text-xs font-bold text-[#1E1E1E]">Shorshe Ilish</p>
              <p className="text-[10px] text-gray-500 italic">Signature Dish</p>
            </div>

            {/* Floating Bottom-Left Card (Royal Thali) */}
            <div className="absolute left-0 sm:left-[-30px] bottom-[10%] w-56 h-32 bg-white rounded-3xl shadow-2xl p-4 -rotate-6 z-35 border border-orange-100 flex gap-3 items-center hidden sm:flex">
              <div className="w-16 h-16 bg-[#FFF7ED] rounded-2xl shrink-0 overflow-hidden">
                <img src={IMAGES.thali} alt="Royal Thali" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-xs font-bold leading-tight text-[#1E1E1E]">Royal Thali Selection</p>
                <div className="flex gap-0.5 mt-1 text-[#F59E0B]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400" />
                  ))}
                </div>
                <p className="text-[9px] uppercase tracking-tighter text-gray-400 mt-0.5">Agartala's Best</p>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

