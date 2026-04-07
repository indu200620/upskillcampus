'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Bike, Store, QrCode, Download } from 'lucide-react';

const TABS = [
  {
    id: 'customer',
    label: 'Customer',
    icon: <Smartphone className="w-5 h-5" />,
    title: 'Order food in seconds',
    description: 'Download the FoodRush app and browse hundreds of restaurants near you. Track your order in real-time, pay seamlessly, and earn FoodRush Coins on every order.',
    cta: 'Download Customer App',
    color: 'bg-red-500',
  },
  {
    id: 'rider',
    label: 'Delivery Partner',
    icon: <Bike className="w-5 h-5" />,
    title: 'Earn on your schedule',
    description: 'Be your own boss with FoodRush delivery. Choose when to work, earn competitive pay per delivery, get weekly payouts, and enjoy insurance coverage while you ride.',
    cta: 'Download Rider App',
    color: 'bg-green-500',
  },
  {
    id: 'restaurant',
    label: 'Restaurant',
    icon: <Store className="w-5 h-5" />,
    title: 'Grow your restaurant',
    description: 'Manage orders, update menus, track analytics, and receive payouts — all from one powerful app. Zero commission means you keep everything you earn.',
    cta: 'Download Partner App',
    color: 'bg-blue-500',
  },
];

export default function AppDownload() {
  const [activeTab, setActiveTab] = useState('customer');
  const activeData = TABS.find(t => t.id === activeTab)!;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Download the App</h2>
          <p className="text-lg text-gray-600">Available for everyone in the FoodRush ecosystem</p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 p-1.5 rounded-2xl flex gap-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-gray-900 shadow-md'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto"
        >
          <div>
            <h3 className="text-3xl font-extrabold text-gray-900 mb-4">{activeData.title}</h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{activeData.description}</p>
            <button className={`${activeData.color} text-white px-8 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-opacity shadow-lg flex items-center gap-2`}>
              <Download className="w-5 h-5" /> {activeData.cta}
            </button>
          </div>
          
          {/* QR Code Placeholder */}
          <div className="flex justify-center">
            <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-3xl p-10 flex flex-col items-center gap-4 w-64">
              <QrCode className="w-32 h-32 text-gray-300" />
              <p className="text-sm font-bold text-gray-500 text-center">Scan to download<br/>{activeData.label} App</p>
            </div>
          </div>
        </motion.div>

        {/* 3 QR Code Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
          {TABS.map((tab) => (
            <div key={tab.id} className="bg-gray-50 rounded-2xl p-6 flex flex-col items-center gap-3 border border-gray-200 hover:shadow-md transition-shadow">
              <QrCode className="w-20 h-20 text-gray-300" />
              <p className="font-bold text-gray-800">{tab.label} App</p>
              <div className="flex gap-2">
                <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full font-medium">iOS</span>
                <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full font-medium">Android</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
