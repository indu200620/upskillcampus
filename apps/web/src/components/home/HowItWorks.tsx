'use client';

import { motion } from 'framer-motion';
import { MousePointer2, ChefHat, Bike, HeartHandshake } from 'lucide-react';

const STEPS = [
  {
    title: "1. Select Location",
    description: "Enter your address or use precise GPS location to find restaurants serving your area.",
    icon: <MousePointer2 className="w-8 h-8 text-white" />,
    color: "bg-blue-500"
  },
  {
    title: "2. Choose Food",
    description: "Browse hundreds of menus, pick your favorite dishes and customize them to your taste.",
    icon: <ChefHat className="w-8 h-8 text-white" />,
    color: "bg-red-500"
  },
  {
    title: "3. Fast Delivery",
    description: "Our dedicated delivery fleet ensures your food arrives hot, fresh, and on time.",
    icon: <Bike className="w-8 h-8 text-white" />,
    color: "bg-red-600"
  },
  {
    title: "4. Enjoy & Earn",
    description: "Earn FoodRush Coins on every order. Zero commission for restaurants means better prices for you.",
    icon: <HeartHandshake className="w-8 h-8 text-white" />,
    color: "bg-green-500"
  }
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">How FoodRush Works</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Get your favorite food delivered in 4 simple steps.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {STEPS.map((step, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              key={idx} 
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 relative group"
            >
              <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mb-6 shadow-md transform group-hover:-translate-y-2 transition-transform duration-300`}>
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
