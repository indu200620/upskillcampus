'use client';

import { useState } from 'react';
import { Clock, Check, X, ChefHat, CheckCircle2 } from 'lucide-react';

const MOCK_ORDERS = [
  { id: '1', orderNo: '#FR1042', customer: 'Rahul K.', items: '2x Biryani, 1x Coke', total: 648, status: 'NEW', time: '2 mins ago' },
  { id: '2', orderNo: '#FR1041', customer: 'Sneha M.', items: '1x Custom Pizza', total: 420, status: 'PREPARING', time: '14 mins ago' },
  { id: '3', orderNo: '#FR1040', customer: 'Vikram S.', items: '4x Garlic Naan, 2x Dal', total: 310, status: 'READY', time: '22 mins ago' }
];

export default function LiveOrders() {
  const [orders, setOrders] = useState(MOCK_ORDERS);

  const updateStatus = (id: string, status: string) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Live Order Queue</h1>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-red-100 text-red-700 font-bold rounded-full text-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> 1 New
          </span>
          <span className="px-3 py-1 bg-red-100 text-red-700 font-bold rounded-full text-sm">1 Preparing</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 items-start">
        {/* NEW ORDERS COLUMN */}
        <div className="bg-gray-100/50 rounded-2xl p-4 border border-gray-200">
          <h2 className="font-bold text-gray-700 mb-4 px-2 tracking-wide text-sm">NEW / TO CONFIRM ({orders.filter(o => o.status === 'NEW').length})</h2>
          <div className="space-y-4">
            {orders.filter(o => o.status === 'NEW').map(order => (
              <div key={order.id} className="bg-white p-5 rounded-xl border-l-4 border-l-red-500 shadow-sm relative overflow-hidden">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-gray-900">{order.orderNo}</h3>
                  <span className="text-xs font-bold text-red-500 animate-pulse flex items-center gap-1"><Clock className="w-3 h-3"/> {order.time}</span>
                </div>
                <p className="text-gray-500 text-sm mb-1">{order.customer}</p>
                <p className="font-medium text-gray-800 mb-4">{order.items}</p>
                <div className="flex gap-2 border-t border-gray-100 pt-4">
                  <button onClick={() => updateStatus(order.id, 'PREPARING')} className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors">
                    <Check className="w-4 h-4" /> Accept
                  </button>
                  <button className="px-4 bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600 py-2 rounded-lg font-bold transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PREPARING COLUMN */}
        <div className="bg-gray-100/50 rounded-2xl p-4 border border-gray-200">
          <h2 className="font-bold text-gray-700 mb-4 px-2 tracking-wide text-sm">KITCHEN PREPARING ({orders.filter(o => o.status === 'PREPARING').length})</h2>
          <div className="space-y-4">
            {orders.filter(o => o.status === 'PREPARING').map(order => (
              <div key={order.id} className="bg-white p-5 rounded-xl border-l-4 border-l-red-500 shadow-sm relative">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-gray-900">{order.orderNo}</h3>
                  <span className="text-xs font-bold text-gray-500 flex items-center gap-1"><Clock className="w-3 h-3"/> {order.time}</span>
                </div>
                <p className="font-medium text-gray-800 mb-4">{order.items}</p>
                <button onClick={() => updateStatus(order.id, 'READY')} className="w-full bg-red-100 text-red-700 hover:bg-red-200 py-2 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors">
                  <ChefHat className="w-4 h-4" /> Mark Ready for Pickup
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* READY COLUMN */}
        <div className="bg-gray-100/50 rounded-2xl p-4 border border-gray-200">
          <h2 className="font-bold text-gray-700 mb-4 px-2 tracking-wide text-sm">WAITING FOR RIDER ({orders.filter(o => o.status === 'READY').length})</h2>
          <div className="space-y-4">
            {orders.filter(o => o.status === 'READY').map(order => (
              <div key={order.id} className="bg-white p-5 rounded-xl border-l-4 border-l-green-500 shadow-sm relative opacity-70">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-gray-900">{order.orderNo}</h3>
                  <span className="text-xs font-bold text-gray-500 flex items-center gap-1"><Clock className="w-3 h-3"/> {order.time}</span>
                </div>
                <p className="font-medium text-gray-800 mb-4">{order.items}</p>
                <div className="w-full bg-green-50 text-green-700 py-2 rounded-lg font-bold flex items-center justify-center gap-2 border border-green-200">
                  <CheckCircle2 className="w-4 h-4" /> Rider Assigned (ETA 4 min)
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
