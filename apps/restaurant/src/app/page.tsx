import { TrendingUp, ShoppingBag, DollarSign, Star } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-red-50 text-red-600 rounded-xl">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <span className="text-sm font-bold text-green-500 flex items-center gap-1"><TrendingUp className="w-4 h-4"/> 12%</span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Orders Today</h3>
          <p className="text-3xl font-extrabold text-gray-900 mt-1">42</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-xl">
              <DollarSign className="w-6 h-6" />
            </div>
            <span className="text-sm font-bold text-green-500 flex items-center gap-1"><TrendingUp className="w-4 h-4"/> 8%</span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Revenue Today</h3>
          <p className="text-3xl font-extrabold text-gray-900 mt-1">₹12,450</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Star className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Average Rating</h3>
          <p className="text-3xl font-extrabold text-gray-900 mt-1">4.6 <span className="text-base text-gray-400 font-normal">/ 5.0</span></p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm min-h-[400px]">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Revenue Overview (7 Days)</h3>
        <div className="w-full h-64 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center text-gray-400 flex-col gap-2">
            <TrendingUp className="w-8 h-8 opacity-50" />
            <p>Chart Rendering Region</p>
        </div>
      </div>
    </div>
  );
}
