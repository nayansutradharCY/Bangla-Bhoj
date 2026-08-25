import React from 'react';
import { Star, MessageSquare, Utensils, Clock } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { motion } from 'motion/react';

export const TrustStats: React.FC = () => {
  const stats = [
    {
      icon: Star,
      title: `${RESTAURANT_INFO.rating} Rating`,
      subtitle: 'Google Rating',
      color: 'text-amber-500 bg-amber-50',
    },
    {
      icon: MessageSquare,
      title: `${RESTAURANT_INFO.reviewCount}`,
      subtitle: 'Google Reviews',
      color: 'text-orange-600 bg-orange-50',
    },
    {
      icon: Utensils,
      title: 'Bengali Cuisine',
      subtitle: 'Traditional & Authentic',
      color: 'text-rose-600 bg-rose-50',
    },
    {
      icon: Clock,
      title: '11 AM – 11 PM',
      subtitle: 'Open Daily',
      color: 'text-emerald-600 bg-emerald-50',
    },
  ];

  return (
    <section className="relative -mt-10 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-3xl p-6 shadow-xl shadow-orange-900/5 border border-orange-100/60"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="flex items-center gap-4 p-4 rounded-2xl bg-orange-50/40 hover:bg-orange-50 transition-colors"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1E1E1E]">{stat.title}</h3>
                <p className="text-xs text-gray-500 font-medium">{stat.subtitle}</p>
              </div>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
};
