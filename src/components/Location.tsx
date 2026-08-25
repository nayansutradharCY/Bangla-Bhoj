import React from 'react';
import { MapPin, Phone, MessageCircle, ExternalLink, Compass } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { motion } from 'motion/react';

export const Location: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-white to-orange-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-[#EA580C] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Compass className="w-4 h-4" />
            <span>Visit Us</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1E1E1E] tracking-tight mb-4">
            Find <span className="text-[#EA580C]">Bangla Bhoj</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            Drop by for an unforgettable Bengali culinary experience in the cultural hub of Agartala.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Address Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-white p-8 rounded-[32px] shadow-xl border border-orange-100"
          >
            <div className="w-14 h-14 rounded-2xl bg-orange-100 text-[#EA580C] flex items-center justify-center mb-6">
              <MapPin className="w-7 h-7" />
            </div>

            <h3 className="text-2xl font-bold text-[#1E1E1E] mb-2">Agartala Outlet</h3>
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              {RESTAURANT_INFO.address}
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Phone className="w-5 h-5 text-[#EA580C]" />
                <span className="font-semibold">{RESTAURANT_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <MessageCircle className="w-5 h-5 text-green-600" />
                <span className="font-semibold">WhatsApp Available for Orders</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3.5 px-6 rounded-full bg-[#EA580C] text-white font-bold text-center shadow-lg shadow-orange-500/20 hover:bg-[#D97706] transition-all flex items-center justify-center gap-2"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="py-3.5 px-6 rounded-full bg-orange-50 text-[#EA580C] font-bold text-center border border-orange-200 hover:bg-orange-100 transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
            </div>
          </motion.div>

          {/* Map Embed or Visual Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 h-[400px] rounded-[32px] overflow-hidden shadow-xl border-4 border-white relative bg-orange-100"
          >
            <iframe
              title="Bangla Bhoj Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.23456789!2d91.2868!3d23.8315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDA0JzUzLjQiTiA5McKwMTcnMTIuNSJF!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
