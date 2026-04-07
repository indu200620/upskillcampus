'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, UtensilsCrossed, MonitorSmartphone } from 'lucide-react';

export default function CallToAction() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Restaurant Partner */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-red-50 rounded-3xl p-10 md:p-14 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <UtensilsCrossed className="w-48 h-48 text-red-900" />
            </div>
            <div className="relative z-10 w-full lg:w-3/4">
              <h3 className="text-3xl font-extrabold text-gray-900 mb-4">Partner with us</h3>
              <p className="text-lg text-gray-700 mb-8">Join the 0% commission revolution. Keep all your profits while we handle the technology and delivery.</p>
              <Link href="/restaurant/login" className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Download App */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-blue-50 rounded-3xl p-10 md:p-14 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <MonitorSmartphone className="w-48 h-48 text-blue-900" />
            </div>
            <div className="relative z-10 w-full lg:w-3/4">
              <h3 className="text-3xl font-extrabold text-gray-900 mb-4">Download the App</h3>
              <p className="text-lg text-gray-700 mb-8">Get the full FoodRush experience on your phone. Track orders live and get exclusive mobile discounts.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-black text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
                  App Store
                </button>
                <button className="bg-black text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
                  Google Play
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
