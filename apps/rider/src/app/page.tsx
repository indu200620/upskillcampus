'use client';

import { useState } from 'react';
import { Navigation, PhoneCall, CheckCircle2, User, MapPin } from 'lucide-react';

export default function RiderActiveDelivery() {
  const [status, setStatus] = useState('ASSIGNED'); // ASSIGNED -> PICKED_UP -> DELIVERED
  const [isOnline, setIsOnline] = useState(true);

  if (!isOnline) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center">
        <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center mb-6">
          <span className="text-gray-400 font-bold text-lg">OFFLINE</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">You are currently offline</h2>
        <p className="text-gray-500 mb-10">Go online to receive new delivery assignments near you.</p>
        <button onClick={() => setIsOnline(true)} className="w-full bg-green-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-600 transition-colors shadow-lg shadow-green-500/30">
          GO ONLINE
        </button>
      </div>
    );
  }

  if (status === 'DELIVERED') {
    return (
      <div className="flex flex-col items-center h-full p-6 text-center animate-in fade-in zoom-in duration-300">
        <div className="flex-1 flex flex-col justify-center items-center w-full">
            <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-2">+ ₹45.00</h2>
            <p className="text-gray-500 font-bold mb-8">Delivery Completed Successfully!</p>
            
            <button onClick={() => setStatus('ASSIGNED')} className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-colors">
            Look for New Orders
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full relative">
      {/* Top Bar Status */}
      <div className="bg-white px-4 py-4 border-b border-gray-200 flex justify-between items-center z-10 shadow-sm relative">
        <h1 className="font-bold text-gray-900">Current Delivery</h1>
        <label className="flex items-center cursor-pointer relative">
          <input type="checkbox" className="sr-only peer" checked={isOnline} onChange={() => setIsOnline(!isOnline)} />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
          <span className="ml-2 text-sm font-bold text-green-600">ONLINE</span>
        </label>
      </div>

      {/* Map Placeholder */}
      <div className="flex-1 bg-yellow-50 relative overflow-hidden flex items-center justify-center flex-col gap-2">
        <div className="absolute inset-0 opacity-10 bg-repeat"></div>
        <MapPin className="text-gray-400 w-12 h-12" />
        <p className="text-gray-500 font-bold max-w-[200px] text-center">Google Map SDK Component Rendering Region</p>
      </div>

      {/* Floating Action Cards */}
      <div className="bg-white rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] px-6 py-6 pb-20 relative z-10 border-t border-gray-100">
        
        {/* Restaurant Card */}
        <div className="mb-6">
          <p className="text-xs font-bold text-red-500 uppercase tracking-wider mb-2">
            {status === 'ASSIGNED' ? 'Pick up from' : 'Already Picked Up'}
          </p>
          <div className="flex justify-between items-center mb-1">
            <h2 className="text-xl font-bold text-gray-900">Zeeshan Biryani</h2>
            <a href="tel:000" className="w-10 h-10 bg-gray-100 text-gray-700 rounded-full flex justify-center items-center"><PhoneCall className="w-4 h-4"/></a>
          </div>
          <p className="text-gray-500 text-sm">Plot 45, Sector 5, Whitefield</p>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-200 mb-6"></div>

        {/* Customer Card */}
        <div className="mb-8">
          <p className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-2">Deliver to</p>
          <div className="flex justify-between items-start mb-1">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Rahul K.</h2>
              <p className="text-gray-500 text-sm mt-1">Apt 4B, Green Gardens complex<br/>Opposite main gate</p>
            </div>
            <a href="tel:000" className="w-10 h-10 bg-gray-100 text-gray-700 rounded-full flex justify-center items-center flex-shrink-0"><PhoneCall className="w-4 h-4"/></a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <button className="bg-gray-100 text-gray-900 py-3 rounded-xl font-bold text-sm hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
            <Navigation className="w-4 h-4" /> Navigate
          </button>
          
          {status === 'ASSIGNED' ? (
            <button onClick={() => setStatus('PICKED_UP')} className="bg-red-500 text-white py-3 rounded-xl font-bold text-sm hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20">
              Confirm Pickup
            </button>
          ) : (
            <button onClick={() => setStatus('DELIVERED')} className="bg-green-500 text-white py-3 rounded-xl font-bold text-sm hover:bg-green-600 transition-colors shadow-lg shadow-green-500/20">
              Mark Delivered
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
