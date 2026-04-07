'use client';

import { Download, Wallet, ArrowUpRight } from 'lucide-react';

const MOCK_PAYOUTS = [
  { id: '1', cycle: 'Oct 01 - Oct 07, 2025', orders: 142, revenue: 45200, deductions: 0, paidOut: 45200, status: 'PAID', date: 'Oct 08, 2025' },
  { id: '2', cycle: 'Sep 24 - Sep 30, 2025', orders: 138, revenue: 42100, deductions: 0, paidOut: 42100, status: 'PAID', date: 'Oct 01, 2025' },
  { id: '3', cycle: 'Sep 17 - Sep 23, 2025', orders: 156, revenue: 48900, deductions: 0, paidOut: 48900, status: 'PAID', date: 'Sep 24, 2025' },
];

export default function PayoutsPage() {
  return (
    <div className="max-w-5xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Weekly Payouts</h1>
          <p className="text-gray-500">Track your settlements. 100% of revenue goes to you.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
          <div className="absolute right-0 top-0 p-4 opacity-10">
            <Wallet className="w-24 h-24" />
          </div>
          <p className="text-red-100 font-medium mb-1">Next Payout (Oct 15)</p>
          <h2 className="text-4xl font-extrabold mb-4">₹24,500</h2>
          <div className="bg-white/20 rounded-lg px-4 py-2 inline-flex border border-white/30 backdrop-blur-sm">
            Pending • 84 Orders
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
          <p className="text-gray-500 font-medium mb-1 flex justify-between">
            Lifetime Earnings
            <ArrowUpRight className="text-green-500 w-5 h-5" />
          </p>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">₹8,45,200</h2>
          <div className="text-sm font-bold text-green-600 bg-green-50 rounded-lg px-3 py-1 inline-flex">
            Zero Platform Deductions Applied
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Settlement History</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm">
                <th className="px-6 py-4 font-bold rounded-tl-2xl">Payout Cycle</th>
                <th className="px-6 py-4 font-bold">Total Orders</th>
                <th className="px-6 py-4 font-bold">Total Revenue</th>
                <th className="px-6 py-4 font-bold">FoodRush Commission</th>
                <th className="px-6 py-4 font-bold">Amount Transferred</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold text-right rounded-tr-2xl">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {MOCK_PAYOUTS.map((payout) => (
                <tr key={payout.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{payout.cycle}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payout.orders}</td>
                  <td className="px-6 py-4 text-sm font-mono text-gray-900">₹{payout.revenue}</td>
                  <td className="px-6 py-4 text-sm font-mono text-red-500 font-bold">₹0</td>
                  <td className="px-6 py-4 text-sm font-mono font-bold text-green-600">₹{payout.paidOut}</td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">{payout.status}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-blue-600 transition-colors"><Download className="w-5 h-5 ml-auto" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
