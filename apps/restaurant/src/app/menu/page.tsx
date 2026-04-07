'use client';

import { useState } from 'react';
import { Plus, GripVertical, Trash2, Edit2 } from 'lucide-react';

const MOCK_CATEGORIES = [
  { 
    id: 'c1', name: 'Recommended', 
    items: [
      { id: 'i1', name: 'Chicken Dum Biryani', price: 299, isVeg: false, available: true },
      { id: 'i2', name: 'Paneer 65', price: 199, isVeg: true, available: true }
    ]
  },
  { 
    id: 'c2', name: 'Main Course', 
    items: [
      { id: 'i3', name: 'Butter Chicken', price: 349, isVeg: false, available: false },
      { id: 'i4', name: 'Garlic Naan', price: 45, isVeg: true, available: true }
    ]
  }
];

export default function MenuManagement() {
  const [categories, setCategories] = useState(MOCK_CATEGORIES);

  return (
    <div className="max-w-4xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Menu Management</h1>
          <p className="text-gray-500">Drag and drop to reorder categories or items</p>
        </div>
        <button className="bg-black text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-800 transition-colors">
          <Plus className="w-5 h-5" /> Add Category
        </button>
      </div>

      <div className="space-y-6">
        {categories.map((category) => (
          <div key={category.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
            {/* Category Header */}
            <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-b border-gray-200">
              <div className="flex items-center gap-3">
                <GripVertical className="w-5 h-5 text-gray-400 cursor-grab" />
                <h2 className="text-lg font-bold text-gray-800">{category.name}</h2>
                <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full font-bold">{category.items.length} Items</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 className="w-4 h-4" /></button>
                <button className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>

            {/* Items List */}
            <div className="p-4 space-y-3">
              {category.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl hover:border-red-200 transition-colors group">
                  <div className="flex items-center gap-4">
                    <GripVertical className="w-5 h-5 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab" />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`w-4 h-4 flex items-center justify-center border-2 ${item.isVeg ? 'border-green-600' : 'border-red-600'} rounded-sm`}>
                          <span className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`}></span>
                        </span>
                        <h3 className="font-bold text-gray-900">{item.name}</h3>
                      </div>
                      <p className="font-mono text-gray-600">₹{item.price}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    {/* Toggle Switch */}
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" checked={item.available} readOnly />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
                      <span className="ml-3 text-sm font-medium text-gray-600 w-16">{item.available ? 'In Stock' : 'Out'}</span>
                    </label>

                    <button className="text-gray-400 hover:text-gray-800"><Edit2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}

              <button className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 font-bold hover:bg-gray-50 hover:text-red-600 transition-colors flex justify-center items-center gap-2">
                <Plus className="w-5 h-5" /> Add item to {category.name}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
