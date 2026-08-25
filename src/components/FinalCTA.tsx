import React from 'react';
import { ArrowRight, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { motion } from 'motion/react';

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-24 bg-[#1E1E1E] text-white relative overflow-hidden rounded-t-[40px] mt-12">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl">
        <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-300 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border border-orange-500/30">
          <Sparkles className="w-4 h-4 text-[#F59E0B]" />
          <span>Experience Authentic Bengali Hospitality</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6">
          Ready for a <span className="text-[#F59E0B]">Royal Bengali Feast?</span>
        </h2>

        <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          {RESTAURANT_INFO.description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#menu"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#EA580C] to-[#F59E0B] text-white font-bold shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2 text-base"
          >
            <span>Explore Menu</span>
            <ArrowRight className="w-5 h-5" />
          </a>

          <a
            href={RESTAURANT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 backdrop-blur-md text-white font-bold border border-white/20 hover:bg-white/20 hover:scale-105 transition-all flex items-center justify-center gap-2 text-base shadow-xl"
          >
            <MessageCircle className="w-5 h-5 text-green-400" />
            <span>Order on WhatsApp</span>
          </a>

          <a
            href={`tel:${RESTAURANT_INFO.phone}`}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 backdrop-blur-md text-white font-bold border border-white/20 hover:bg-white/20 hover:scale-105 transition-all flex items-center justify-center gap-2 text-base shadow-xl"
          >
            <Phone className="w-5 h-5 text-amber-400" />
            <span>Call Now</span>
          </a>
        </div>
      </div>
    </section>
  );
};
