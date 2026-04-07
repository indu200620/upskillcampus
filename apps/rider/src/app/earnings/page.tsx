'use client';

import { ArrowUpRight, TrendingUp, Calendar, CheckCircle2 } from 'lucide-react';

export default function RiderEarnings() {
  return (
    <div className="flex flex-col h-full bg-gray-50 pb-24 px-4 pt-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Earnings</h1>
        <div className="bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100 text-sm font-bold text-gray-700 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-red-500" /> Today
        </div>
      </div>

      {/* Main Today Earning Card */}
      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-3xl p-6 text-white shadow-lg shadow-green-500/30 w-full mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <TrendingUp className="w-32 h-32" />
        </div>
        <p className="text-green-100 font-medium mb-1">Today's Earnings</p>
        <h2 className="text-5xl font-black mb-4 tracking-tight">₹845<span className="text-2xl text-green-200">.00</span></h2>
        
        <div className="flex justify-between items-center bg-white/20 px-4 py-3 rounded-xl backdrop-blur-sm border border-white/30">
          <div className="text-center">
            <p className="text-green-100 text-xs font-bold uppercase">Deliveries</p>
            <p className="font-bold text-lg">12</p>
          </div>
          <div className="w-px h-8 bg-white/30"></div>
          <div className="text-center">
            <p className="text-green-100 text-xs font-bold uppercase">Online Time</p>
            <p className="font-bold text-lg">4h 30m</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-end mb-4">
        <h2 className="text-lg font-bold text-gray-900">Recent Deliveries</h2>
        <button className="text-red-600 text-sm font-bold">See all</button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex-1 overflow-y-auto">
        {[1, 2, 3, 4, 5].map((item, idx) => (
          <div key={idx} className={`p-4 flex justify-between items-center ${idx !== 4 ? 'border-b border-gray-100' : ''}`}>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">Order #FR104{item}</p>
                <p className="text-xs text-gray-500 font-medium mt-0.5">2:30 PM • 4.2 km</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-green-600 font-mono tracking-tight">+₹{60 + (item * 5)}.00</p>
              <p className="text-xs text-gray-400 mt-0.5 border border-gray-200 px-1 rounded bg-gray-50 inline-block font-mono">Paid</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
