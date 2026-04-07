'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { CheckCircle2, Clock, Check, Utensils, Bike, MapPin } from 'lucide-react';
import io from 'socket.io-client';

const STEPS = [
  { id: 'PLACED', label: 'Order Placed', icon: <Check className="w-5 h-5" /> },
  { id: 'CONFIRMED', label: 'Confirmed', icon: <CheckCircle2 className="w-5 h-5" /> },
  { id: 'PREPARING', label: 'Preparing', icon: <Utensils className="w-5 h-5" /> },
  { id: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', icon: <Bike className="w-5 h-5" /> },
  { id: 'DELIVERED', label: 'Delivered', icon: <MapPin className="w-5 h-5" /> },
];

export default function OrderTracking() {
  const { id } = useParams();
  const [order, setOrder] = useState<any>(null);
  
  // Mock initial fetch
  useEffect(() => {
    // In real app, fetch from /api/orders/:id
    setOrder({
      id,
      orderNumber: id,
      status: 'PREPARING',
      restaurantName: 'Zeeshan Biryani',
      total: 648,
      items: [{ name: 'Chicken Dum Biryani', quantity: 2 }]
    });

    // Mock socket connection
    const socket = io('http://localhost:4000');
    socket.emit('join_customer', 'mock-user-id');
    
    socket.on('order_status_update', (data) => {
      if (data.orderId === id) {
        setOrder((prev: any) => ({ ...prev, status: data.status }));
      }
    });

    return () => { socket.disconnect(); };
  }, [id]);

  const currentStepIndex = STEPS.findIndex(s => s.id === order?.status);

  if (!order) return <div className="py-20 text-center"><div className="animate-spin w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full mx-auto"></div></div>;

  return (
    <div className="max-w-3xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm mb-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Order # {order.orderNumber}</p>
            <h1 className="text-3xl font-extrabold text-gray-900">{order.restaurantName}</h1>
          </div>
          <div className="text-right">
            <span className="inline-block bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-bold text-sm">ETA: 24 mins</span>
          </div>
        </div>

        {/* Vertical Timeline Tracker */}
        <div className="relative pl-6 py-6 border-l-2 border-gray-100 space-y-12 ml-4">
          {STEPS.map((step, idx) => {
            const isCompleted = idx <= currentStepIndex;
            const isCurrent = idx === currentStepIndex;
            
            return (
              <div key={step.id} className="relative">
                <div className={`absolute -left-[45px] w-12 h-12 rounded-full border-4 flex items-center justify-center transition-colors shadow-sm ${
                  isCompleted ? 'bg-red-500 border-red-100 text-white' : 'bg-gray-100 border-white text-gray-400'
                }`}>
                  {step.icon}
                </div>
                <div className={`pl-4 ${isCompleted ? 'opacity-100' : 'opacity-40'}`}>
                  <h3 className={`text-xl font-bold ${isCurrent ? 'text-red-500' : 'text-gray-900'}`}>{step.label}</h3>
                  {isCurrent && (
                    <p className="text-gray-500 mt-1 flex items-center gap-1 text-sm font-medium">
                      <Clock className="w-4 h-4" /> Just updated
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 flex justify-between items-center">
        <div>
          <p className="text-sm text-gray-500 font-medium">Total Paid</p>
          <p className="text-2xl font-mono font-bold text-gray-900">₹{order.total}</p>
        </div>
        <button className="bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors">
          Need Help?
        </button>
      </div>
    </div>
  );
}
