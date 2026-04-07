'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Minus, Plus, Trash2, ArrowRight, Tag } from 'lucide-react';

const MOCK_CART = [
  { id: '1', name: 'Chicken Dum Biryani', price: 299, quantity: 2, isVeg: false },
  { id: '2', name: 'Paneer Butter Masala', price: 249, quantity: 1, isVeg: true },
  { id: '3', name: 'Garlic Naan', price: 45, quantity: 4, isVeg: true },
];

export default function CartPage() {
  const [items, setItems] = useState(MOCK_CART);

  const updateQty = (id: string, delta: number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? 30 : 0;
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + taxes;

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto py-20 px-4 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Looks like you haven&apos;t added anything to your cart yet.</p>
        <Link href="/home" className="bg-red-500 text-white px-8 py-3 rounded-full font-bold hover:bg-red-600 transition-colors">
          Browse Restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Secure Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Items</h2>
            
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between items-center pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`w-4 h-4 flex items-center justify-center border-2 ${item.isVeg ? 'border-green-600' : 'border-red-600'} rounded-sm`}>
                        <span className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`}></span>
                      </span>
                      <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    </div>
                    <p className="text-gray-500 font-medium font-mono text-sm">₹{item.price}</p>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="flex items-center bg-gray-50 rounded-lg p-1 border border-gray-200">
                      <button onClick={() => updateQty(item.id, -1)} className="p-1 hover:bg-white rounded-md text-gray-600"><Minus className="w-4 h-4" /></button>
                      <span className="w-8 text-center font-semibold text-gray-900">{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="p-1 hover:bg-white rounded-md text-gray-600"><Plus className="w-4 h-4" /></button>
                    </div>
                    <p className="font-bold text-gray-900 font-mono w-16 text-right">₹{item.price * item.quantity}</p>
                    <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 flex items-center gap-3">
              <input type="text" placeholder="Add cooking instructions (optional)" className="w-full bg-gray-50 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 border border-gray-200" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-28">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Bill Details</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Item Total</span>
                <span className="font-mono text-gray-900 font-medium">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Partner Fee</span>
                <span className="font-mono text-gray-900 font-medium">₹{deliveryFee}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Taxes & Charges (5%)</span>
                <span className="font-mono text-gray-900 font-medium">₹{taxes}</span>
              </div>
            </div>
            
            <div className="border-t border-dashed border-gray-300 pt-4 mb-6">
              <div className="flex justify-between items-center text-lg font-bold text-gray-900">
                <span>To Pay</span>
                <span className="font-mono text-red-500 text-xl tracking-tight">₹{total}</span>
              </div>
            </div>
            
            <Link href="/checkout" className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl py-4 flex items-center justify-center gap-2 font-bold text-lg hover:shadow-lg hover:scale-[1.02] transition-all">
              Proceed to Pay <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
