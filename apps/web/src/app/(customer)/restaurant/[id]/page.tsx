'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import axios from 'axios';
import { Star, Clock, Info, Plus } from 'lucide-react';

export default function RestaurantDetailPage() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurant = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/restaurants/${id}`);
        setRestaurant(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchRestaurant();
  }, [id]);

  if (loading) return <div className="py-20 text-center"><div className="animate-spin w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full mx-auto"></div></div>;
  if (!restaurant) return <div className="py-20 text-center text-xl font-bold text-gray-800">Restaurant not found</div>;

  return (
    <main className="pb-20 bg-gray-50 min-h-screen">
      {/* Restaurant Header */}
      <div className="bg-white border-b border-gray-200 pt-10 pb-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{restaurant.name}</h1>
              <p className="text-gray-500 mb-4">{restaurant.cuisine?.join(', ')} • {restaurant.city}</p>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-1 font-bold text-gray-900">
                  <Star className="w-5 h-5 text-green-600 fill-green-600" /> {restaurant.avgRating?.toFixed(1)}
                  <span className="text-gray-500 font-normal">({restaurant.totalReviews})</span>
                </div>
                <div className="flex items-center gap-1 font-medium text-gray-700">
                  <Clock className="w-4 h-4" /> {restaurant.avgDeliveryTime} mins
                </div>
                <div className="flex items-center gap-1 font-medium text-red-600">
                  <Info className="w-4 h-4" /> Zero Commission
                </div>
              </div>
            </div>
            <div className="text-right border border-gray-200 rounded-xl p-3 bg-gray-50">
              <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Delivery Fee</p>
              <p className="text-xl font-semibold text-gray-900 mt-1">Free</p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Categories */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {restaurant.menuCategories?.map((category: any) => (
          <div key={category.id} className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{category.name}</h2>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {category.items?.map((item: any, idx: number) => (
                <div key={item.id} className={`p-6 flex justify-between gap-6 hover:bg-gray-50 transition-colors ${idx !== category.items.length - 1 ? 'border-b border-gray-100' : ''}`}>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`w-4 h-4 flex items-center justify-center border-2 ${item.isVeg ? 'border-green-600' : 'border-red-600'} rounded-sm flex-shrink-0`}>
                        <span className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`}></span>
                      </span>
                      <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                    </div>
                    <p className="font-medium text-gray-900 mb-2">₹{item.price}</p>
                    <p className="text-gray-500 text-sm leading-relaxed max-w-lg">{item.description}</p>
                  </div>
                  <div className="relative w-32 h-32 flex-shrink-0">
                    {item.image ? (
                       <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-xl" />
                    ) : (
                       <div className="w-full h-full bg-gray-100 rounded-xl border border-gray-200"></div>
                    )}
                   
                    <button className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white text-green-600 border border-gray-200 shadow-md font-bold px-6 py-2 rounded-lg hover:bg-gray-50 flex items-center gap-1 transition-all">
                      ADD <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        {(!restaurant.menuCategories || restaurant.menuCategories.length === 0) && (
          <p className="text-gray-500 text-center py-10">Menu is currently being updated.</p>
        )}
      </div>
    </main>
  );
}
