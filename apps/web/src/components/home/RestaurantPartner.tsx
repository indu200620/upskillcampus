'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Rocket, PiggyBank, TrendingUp } from 'lucide-react';

const SLIDES = [
  {
    icon: <Rocket className="w-12 h-12 text-red-500" />,
    heading: 'Onboard Fast, Serve Better',
    description: 'Get your restaurant live on FoodRush in under 24 hours. Our streamlined onboarding process means you start receiving orders quickly with minimal paperwork.',
    cta: 'Start Onboarding',
    bg: 'bg-gradient-to-br from-red-50 to-red-100',
  },
  {
    icon: <PiggyBank className="w-12 h-12 text-green-600" />,
    heading: 'Keep More Profit, Pay Less',
    description: 'Zero commission fees mean every rupee your customers pay goes directly to you. No hidden charges, no percentage cuts — just pure profit for your restaurant.',
    cta: 'Calculate Savings',
    bg: 'bg-gradient-to-br from-green-50 to-emerald-100',
  },
  {
    icon: <TrendingUp className="w-12 h-12 text-blue-600" />,
    heading: 'Reach More Diners, Boost Sales',
    description: 'Tap into thousands of hungry customers in your city. Our powerful recommendation engine and marketing tools help you reach new diners every day.',
    cta: 'See Growth Plans',
    bg: 'bg-gradient-to-br from-blue-50 to-indigo-100',
  },
];

export default function RestaurantPartner() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((prev) => (prev + 1) % SLIDES.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Restaurant Partners</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Join 10,000+ restaurant partners growing their business with FoodRush</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className={`${SLIDES[current].bg} rounded-3xl p-10 md:p-16 relative overflow-hidden`}
            >
              <div className="flex flex-col md:flex-row items-center gap-10">
                <div className="flex-shrink-0 w-24 h-24 bg-white rounded-2xl shadow-lg flex items-center justify-center">
                  {SLIDES[current].icon}
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-3xl font-extrabold text-gray-900 mb-4">{SLIDES[current].heading}</h3>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">{SLIDES[current].description}</p>
                  <button className="inline-flex items-center gap-2 bg-black text-white px-8 py-3.5 rounded-full font-bold hover:bg-gray-800 transition-colors shadow-lg">
                    {SLIDES[current].cta} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <button onClick={() => setCurrent((current - 1 + SLIDES.length) % SLIDES.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur rounded-full shadow-md flex items-center justify-center hover:bg-white">
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur rounded-full shadow-md flex items-center justify-center hover:bg-white">
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>

          <div className="flex justify-center gap-2 mt-6">
            {SLIDES.map((_, idx) => (
              <button key={idx} onClick={() => setCurrent(idx)} className={`h-2.5 rounded-full transition-all duration-300 ${idx === current ? 'w-8 bg-red-500' : 'w-2.5 bg-gray-300'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
