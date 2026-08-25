import React from 'react';
import { Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/images';
import { RESTAURANT_INFO } from '../data/restaurant';
import { motion } from 'motion/react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 bg-orange-100 text-[#EA580C] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Our Heritage & Hospitality</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E1E1E] tracking-tight mb-6">
            A Taste That <span className="text-[#EA580C]">Feels Like Home</span>
          </h2>

          <p className="text-gray-600 text-base sm:text-lg mb-8 leading-relaxed">
            Located in the heart of Agartala at Banamalipur, Bangla Bhoj is your ultimate destination for traditional Bengali cuisine. Whether you are craving a royal thali or aromatic seafood, our warm ambience and dedicated service offer an unforgettable dining experience.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {RESTAURANT_INFO.services.map((service, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#EA580C] shrink-0" />
                <span className="font-medium text-sm text-gray-700">{service}</span>
              </div>
            ))}
          </div>

          <a
            href={RESTAURANT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#EA580C] to-[#F59E0B] text-white font-bold shadow-lg shadow-orange-500/20 hover:scale-105 transition-all"
          >
            <span>Plan Your Visit</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <div className="relative rounded-[32px] overflow-hidden shadow-2xl aspect-[4/3] bg-orange-100 border-4 border-white">
            <img
              src={IMAGES.restaurantInterior}
              alt="Bangla Bhoj Restaurant Interior"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <span className="text-xs uppercase tracking-wider text-orange-200 font-semibold">Agartala, Tripura</span>
              <h3 className="text-2xl font-bold mt-1">Welcoming Ambience & Private Dining</h3>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
