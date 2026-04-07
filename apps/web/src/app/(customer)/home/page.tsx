'use client';

import { useState, useEffect } from 'react';
import { MapPin, Search, Star, Clock } from 'lucide-react';
import axios from 'axios';
import Categories from '@/components/home/Categories';
import Link from 'next/link';

interface Restaurant {
  id: string;
  name: string;
  cuisine: string[];
  avgRating: number;
  avgDeliveryTime: number;
  coverImage?: string;
  isVerified: boolean;
  isOpen: boolean;
}

export default function CustomerHome() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        const url = searchQuery
          ? `${process.env.NEXT_PUBLIC_API_URL}/api/restaurants/search?q=${searchQuery}`
          : `${process.env.NEXT_PUBLIC_API_URL}/api/restaurants`;
        
        const res = await axios.get(url);
        // Fallback to empty array if restaurants is undefined
        setRestaurants(res.data?.restaurants || []);
      } catch (error) {
        console.error('Failed to fetch restaurants:', error);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchRestaurants();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  return (
    <main className="pb-20">
      {/* Location & Search Bar */}
      <div className="bg-white border-b border-gray-100 py-4 sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-2 text-gray-800 font-medium cursor-pointer hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors">
            <MapPin className="text-red-500" />
            <span className="truncate max-w-[200px]">Locating...</span>
          </div>
          
          <div className="relative w-full sm:w-96">
            <input 
              type="text" 
              placeholder="Search restaurants or dish..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-100 rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
            />
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          </div>
        </div>
      </div>

      <Categories />

      {/* Recommended Restaurants List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
          {searchQuery ? 'Search Results' : 'Restaurants near you'}
          {loading && <div className="w-5 h-5 border-2 border-red-500 border-t-transparent rounded-full animate-spin"></div>}
        </h2>
        
        {!loading && restaurants.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
            <p className="text-xl text-gray-600 font-medium">No restaurants found 🥺</p>
            <p className="text-gray-500 mt-2">Try searching for something else like "Pizza" or "Biryani"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {restaurants.map((rest) => (
              <Link href={`/restaurant/${rest.id}`} key={rest.id}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-100 group cursor-pointer h-full flex flex-col relative">
                  {!rest.isOpen && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-10 flex items-center justify-center">
                      <span className="bg-gray-900 text-white px-4 py-2 rounded-lg font-bold">Currently Closed</span>
                    </div>
                  )}
                  <div className="h-48 bg-gray-200 overflow-hidden relative">
                    <img src={rest.coverImage || `https://via.placeholder.com/400x200?text=${rest.name}`} alt={rest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-green-600 shadow-sm">
                      0% Commission Match
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-gray-900 line-clamp-1 break-all pr-2">{rest.name}</h3>
                      <div className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 flex-shrink-0 rounded-md font-bold text-sm">
                        {rest.avgRating.toFixed(1)} <Star className="w-3 h-3 fill-current" />
                      </div>
                    </div>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-1 leading-relaxed">{rest.cuisine.join(', ')}</p>
                    <div className="mt-auto flex items-center gap-4 text-sm text-gray-600 border-t border-gray-100 pt-4">
                      <div className="flex items-center gap-1"><Clock className="w-4 h-4" /> {rest.avgDeliveryTime} min</div>
                      <div className="flex items-center gap-1 text-red-500 font-medium tracking-tight">Free Delivery</div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
