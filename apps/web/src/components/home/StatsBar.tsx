'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Store, MapPin, Package, Clock } from 'lucide-react';

const STATS = [
  { label: 'Restaurants', value: 10000, suffix: '+', icon: <Store className="w-6 h-6" />, color: 'text-red-500' },
  { label: 'Cities', value: 50, suffix: '+', icon: <MapPin className="w-6 h-6" />, color: 'text-blue-500' },
  { label: 'Orders Delivered', value: 500000, suffix: '+', icon: <Package className="w-6 h-6" />, color: 'text-green-500' },
  { label: 'Avg Delivery Time', value: 28, suffix: ' min', icon: <Clock className="w-6 h-6" />, color: 'text-purple-500' },
];

function AnimatedCounter({ target, suffix, duration = 2000 }: { target: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [hasStarted, target, duration]);

  const formatNumber = (num: number) => {
    if (num >= 100000) return (num / 100000).toFixed(0) + 'L';
    if (num >= 1000) return (num / 1000).toFixed(0) + 'K';
    return num.toString();
  };

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">
      {formatNumber(count)}{suffix}
    </div>
  );
}

export default function StatsBar() {
  return (
    <section className="py-16 bg-gradient-to-r from-gray-900 to-black text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center"
            >
              <div className={`${stat.color} mb-4 flex justify-center`}>
                {stat.icon}
              </div>
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              <p className="text-gray-400 font-medium mt-2 text-sm tracking-wide uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
