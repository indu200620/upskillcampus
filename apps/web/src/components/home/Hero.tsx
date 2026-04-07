'use client';

import { motion } from 'framer-motion';
import { Search, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-red-50 pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Abstract background shapes */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-red-200 rounded-full mix-blend-multiply opacity-50 animate-blob"></div>
      <div className="absolute top-0 right-80 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply opacity-50 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-red-200 rounded-full mix-blend-multiply opacity-50 animate-blob animation-delay-4000"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6"
        >
          Zero Commission. <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">Pure Food Joy.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto mb-10"
        >
          Discover the best local restaurants near you. Fast delivery, fresh ingredients, and the lowest prices guaranteed.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="max-w-3xl mx-auto bg-white p-2 rounded-full shadow-2xl flex flex-col md:flex-row items-center relative overflow-hidden ring-1 ring-black/5"
        >
          <div className="flex items-center w-full md:w-1/3 px-4 py-3 md:py-0 border-b md:border-b-0 md:border-r border-gray-100">
            <MapPin className="text-red-500 w-5 h-5 flex-shrink-0" />
            <input 
              type="text" 
              placeholder="Enter your location..." 
              className="w-full pl-3 outline-none text-gray-700 bg-transparent placeholder-gray-400 font-medium"
            />
          </div>
          <div className="flex items-center w-full md:w-2/3 px-4 py-3 md:py-0">
            <Search className="text-gray-400 w-5 h-5 flex-shrink-0" />
            <input 
              type="text" 
              placeholder="Search for restaurants, cuisines, or dishes..." 
              className="w-full pl-3 outline-none text-gray-700 bg-transparent placeholder-gray-400 font-medium"
            />
            <button className="hidden md:block bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-3.5 rounded-full font-bold hover:shadow-lg hover:scale-105 transition-all transform ml-2">
              Search
            </button>
          </div>
          <button className="md:hidden w-[calc(100%-1rem)] m-2 bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-3.5 rounded-full font-bold shadow-md">
            Search Food
          </button>
        </motion.div>
      </div>
    </div>
  );
}
