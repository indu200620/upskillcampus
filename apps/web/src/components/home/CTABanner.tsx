'use client';

import { motion } from 'framer-motion';
import { Zap, Download } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="py-0">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 relative overflow-hidden"
      >
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-white rounded-full"></div>
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
                <Zap className="w-8 h-8 text-yellow-300 fill-yellow-300" />
                <span className="text-white/80 font-bold text-lg">FoodRush</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                Fresh food is just a<br className="hidden md:block" /> delivery away
              </h2>
              <p className="text-white/80 text-lg max-w-lg">
                Download the FoodRush app now and get ₹100 off your first order. Zero commission means better prices for you.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-2">
                <Download className="w-5 h-5" /> Download App
              </button>
              <button className="bg-white/10 backdrop-blur text-white border-2 border-white/30 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
