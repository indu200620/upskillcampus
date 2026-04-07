'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const FOOD_SLIDES = [
  { title: 'Sizzling Biryani', subtitle: 'Aromatic spices, tender meat, perfect every time', gradient: 'from-amber-600 to-red-600', emoji: '🍛' },
  { title: 'Fresh Pizza', subtitle: 'Wood-fired, crispy crust, loaded with toppings', gradient: 'from-red-500 to-red-700', emoji: '🍕' },
  { title: 'Juicy Burgers', subtitle: 'Hand-smashed patties with artisan buns', gradient: 'from-yellow-600 to-red-500', emoji: '🍔' },
  { title: 'Chinese Wok', subtitle: 'Fiery wok tossed noodles and Manchurian', gradient: 'from-red-700 to-orange-600', emoji: '🍜' },
  { title: 'Sweet Desserts', subtitle: 'Gulab Jamun, Pastries, Ice Cream & More', gradient: 'from-pink-500 to-red-500', emoji: '🍰' },
];

export default function FoodCarousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((prev) => (prev + 1) % FOOD_SLIDES.length), []);
  const prev = () => setCurrent((prev) => (prev - 1 + FOOD_SLIDES.length) % FOOD_SLIDES.length);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">What are you craving today?</h2>
        
        <div className="relative">
          <div className="overflow-hidden rounded-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.4 }}
                className={`bg-gradient-to-r ${FOOD_SLIDES[current].gradient} rounded-3xl p-12 md:p-16 flex items-center justify-between min-h-[280px]`}
              >
                <div className="text-white max-w-lg">
                  <h3 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">{FOOD_SLIDES[current].title}</h3>
                  <p className="text-xl text-white/80 mb-8">{FOOD_SLIDES[current].subtitle}</p>
                  <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-bold hover:shadow-xl hover:scale-105 transition-all">
                    Order Now
                  </button>
                </div>
                <div className="hidden md:flex items-center justify-center text-[120px] md:text-[160px] opacity-80 hover:scale-110 transition-transform duration-300">
                  {FOOD_SLIDES[current].emoji}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-colors">
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-colors">
            <ChevronRight className="w-6 h-6 text-gray-800" />
          </button>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {FOOD_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${idx === current ? 'w-8 bg-red-500' : 'w-2.5 bg-gray-300 hover:bg-gray-400'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
