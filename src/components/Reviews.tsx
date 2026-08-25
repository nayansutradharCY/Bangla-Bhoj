import React from 'react';
import { Star, MessageSquare, ExternalLink, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { motion } from 'motion/react';

export const Reviews: React.FC = () => {
  const reviewThemes = [
    {
      tag: 'Cosy & Welcoming',
      comment: 'A wonderful cosy atmosphere that makes you feel instantly at home while dining with family.',
    },
    {
      tag: 'Authentic Flavors',
      comment: 'The flavorful Ilish Thali and Basanti Pulao are absolute masterpieces. Unmatched taste in Agartala!',
    },
    {
      tag: 'Homely Experience',
      comment: 'Every dish carries that authentic touch of home-cooked Bengali meals prepared with genuine care.',
    },
    {
      tag: 'Polite Staff',
      comment: 'Polite and helpful staff ensuring quick service and a delightful overall dining experience.',
    },
  ];

  return (
    <section id="reviews" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 bg-orange-100 text-[#EA580C] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
          <Sparkles className="w-4 h-4" />
          <span>Customer Sentiment</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1E1E1E] tracking-tight mb-4">
          Loved by <span className="text-[#EA580C]">Bengali Food Lovers</span>
        </h2>
        
        <div className="flex items-center justify-center gap-4 mt-6">
          <div className="flex items-center gap-1.5 bg-amber-50 px-4 py-2 rounded-full border border-amber-200 shadow-sm">
            <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            <span className="font-extrabold text-[#1E1E1E] text-lg">{RESTAURANT_INFO.rating}</span>
            <span className="text-gray-500 text-sm">/ 5.0</span>
          </div>
          <div className="flex items-center gap-1.5 bg-orange-50 px-4 py-2 rounded-full border border-orange-200 shadow-sm">
            <MessageSquare className="w-5 h-5 text-[#EA580C]" />
            <span className="font-extrabold text-[#1E1E1E] text-lg">{RESTAURANT_INFO.reviewCount}</span>
            <span className="text-gray-500 text-sm">Google Reviews</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {reviewThemes.map((review, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white p-6 rounded-[24px] shadow-lg border border-orange-100 flex flex-col justify-between hover:border-[#EA580C] transition-colors"
          >
            <div>
              <div className="flex text-amber-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-[#EA580C] text-xs font-bold mb-3">
                {review.tag}
              </span>
              <p className="text-gray-600 text-sm italic leading-relaxed">"{review.comment}"</p>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 font-medium">
              <span>Verified Google Review</span>
              <span className="text-green-600 font-semibold">★ Google</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <a
          href={RESTAURANT_INFO.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-orange-50 text-[#EA580C] font-bold border border-orange-200 hover:bg-[#EA580C] hover:text-white transition-all shadow-sm"
        >
          <span>View All 2,099+ Google Reviews</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
