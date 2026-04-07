'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQ_DATA = [
  { q: 'What makes FoodRush stand out?', a: 'FoodRush operates on a zero-commission model, meaning restaurants keep 100% of their earnings. We focus on fair pricing for customers, better pay for delivery partners, and advanced technology to streamline the food delivery experience.' },
  { q: 'What opportunities does FoodRush provide for delivery partners?', a: 'FoodRush offers competitive per-delivery payouts, flexible hours, weekly settlements, insurance coverage, and performance bonuses. Our delivery partners earn more compared to other platforms thanks to our efficient routing system.' },
  { q: 'What does it take to start delivering with FoodRush?', a: 'You need a valid driving license, a two-wheeler or bicycle, a smartphone with internet, and basic KYC documents. The onboarding process takes less than 48 hours after document verification.' },
  { q: 'How can restaurants benefit from joining FoodRush?', a: 'Restaurants benefit from zero commission fees, a growing customer base, real-time order management tools, analytics dashboards, and dedicated account management to help boost sales and visibility.' },
  { q: 'Is it complicated for restaurants to join FoodRush?', a: 'Not at all! Our onboarding is designed to be quick and simple. Upload your menu, set your hours, verify documents, and you can start receiving orders within 24 hours of approval.' },
  { q: 'Is there a fee to join FoodRush as a restaurant partner?', a: 'There is no joining fee and zero commission on orders. FoodRush generates revenue through a small platform fee paid by customers, not restaurants. This means more profit stays with you.' },
  { q: 'What kind of support does FoodRush offer to restaurant partners?', a: 'We provide 24/7 partner support, a dedicated relationship manager, marketing support, professional food photography for your menu, and detailed analytics to help you grow your business.' },
  { q: 'Why choose FoodRush for food delivery, delivery work, or restaurant partnership?', a: 'FoodRush is built on fairness — zero commission for restaurants, better pay for riders, and lower prices for customers. Our technology is cutting-edge, our support is world-class, and our community is growing rapidly across India.' },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600">Everything you need to know about FoodRush</p>
        </div>

        <div className="space-y-4">
          {FAQ_DATA.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span className="text-lg font-bold text-gray-900 pr-4">{item.q}</span>
                <motion.div
                  animate={{ rotate: openIndex === idx ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
