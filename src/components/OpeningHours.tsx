import React from 'react';
import { Clock, Calendar, CheckCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { motion } from 'motion/react';

export const OpeningHours: React.FC = () => {
  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-[#EA580C] to-[#F59E0B] rounded-[32px] p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8"
      >
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/30 shadow-inner">
            <Clock className="w-8 h-8 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="w-4 h-4 text-orange-200" />
              <span className="text-xs uppercase tracking-widest text-orange-200 font-bold">Operating Hours</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold">{RESTAURANT_INFO.openingHours}</h3>
            <p className="text-orange-100 text-sm mt-1">Dine-in, takeaway, and home delivery services active daily.</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 text-white font-semibold text-sm">
          <CheckCircle className="w-5 h-5 text-emerald-300" />
          <span>Kitchen Currently Open</span>
        </div>
      </motion.div>
    </section>
  );
};
