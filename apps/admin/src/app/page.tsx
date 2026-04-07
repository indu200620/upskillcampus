'use client';

import { TrendingUp, Users, ShoppingBag, Store, Bike, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const revenueData = [
  { name: 'Mon', revenue: 4000 },
  { name: 'Tue', revenue: 3000 },
  { name: 'Wed', revenue: 5000 },
  { name: 'Thu', revenue: 2780 },
  { name: 'Fri', revenue: 8900 },
  { name: 'Sat', revenue: 11900 },
  { name: 'Sun', revenue: 9490 },
];

const cityData = [
  { name: 'Bangalore', orders: 4000 },
  { name: 'Mumbai', orders: 3500 },
  { name: 'Delhi', orders: 2800 },
  { name: 'Kolkata', orders: 1900 },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8 max-w-full overflow-x-hidden">
      {/* Top Warning/Alert Banner */}
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg flex items-start gap-4">
        <AlertCircle className="text-yellow-600 mt-0.5" />
        <div>
          <h3 className="text-yellow-800 font-bold text-sm">Action Required: Pending Verification</h3>
          <p className="text-yellow-700 text-sm mt-1">There are 12 new restaurants and 45 new riders waiting for manual document verification.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-gray-500 font-bold text-sm">Total GMV (Today)</h3>
            <span className="p-2 bg-blue-50 text-blue-600 rounded-lg"><TrendingUp className="w-5 h-5"/></span>
          </div>
          <p className="text-3xl font-black text-gray-900">₹1,42,390</p>
          <p className="text-green-600 text-sm font-bold mt-2">+12.5% from yesterday</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-gray-500 font-bold text-sm">Total Orders</h3>
            <span className="p-2 bg-red-50 text-red-600 rounded-lg"><ShoppingBag className="w-5 h-5"/></span>
          </div>
          <p className="text-3xl font-black text-gray-900">1,204</p>
          <p className="text-green-600 text-sm font-bold mt-2">+5.2% from yesterday</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-gray-500 font-bold text-sm">Active Restaurants</h3>
            <span className="p-2 bg-pink-50 text-pink-600 rounded-lg"><Store className="w-5 h-5"/></span>
          </div>
          <p className="text-3xl font-black text-gray-900">48</p>
          <p className="text-gray-500 text-sm font-bold mt-2">3 pending approval</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-gray-500 font-bold text-sm">Active Riders</h3>
            <span className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Bike className="w-5 h-5"/></span>
          </div>
          <p className="text-3xl font-black text-gray-900">156</p>
          <p className="text-gray-500 text-sm font-bold mt-2">12 online now</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 min-h-[400px]">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Revenue Trend (7 Days)</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `₹${value/1000}k`} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={4} dot={{r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff'}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 min-h-[400px]">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Orders by City</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="orders" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
