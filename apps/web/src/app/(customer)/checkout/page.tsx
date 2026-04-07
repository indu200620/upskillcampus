'use client';

import { useState } from 'react';
import { CreditCard, Wallet, Truck, MapPin } from 'lucide-react';

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [orderState, setOrderState] = useState('INITIAL'); // INITIAL -> PROCESSING -> SUCCESS

  const handlePayment = () => {
    setOrderState('PROCESSING');
    
    // Simulate Razorpay or backend validation delay
    setTimeout(() => {
      setOrderState('SUCCESS');
    }, 2000);
  };

  if (orderState === 'SUCCESS') {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4 text-center">
        <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <Truck className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Order Confirmed!</h1>
        <p className="text-lg text-gray-600 mb-10">Your food is being prepared and will be assigned to a rider shortly.</p>
        <div className="bg-gray-50 border border-gray-200 p-6 rounded-2xl max-w-sm mx-auto mb-8">
          <p className="text-sm text-gray-500">Order ID</p>
          <p className="font-mono font-bold text-xl tracking-wider text-gray-900">FR_837424</p>
        </div>
        <a href="/orders/FR_837424" className="bg-black text-white px-8 py-3.5 rounded-full font-bold hover:bg-gray-800 transition-colors">
          Track Live Status
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Payment Details</h1>
      
      <div className="bg-white border border-gray-200 rounded-3xl p-8 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <MapPin className="text-red-500" /> Delivery Address
        </h2>
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex justify-between items-start">
          <div>
            <span className="bg-gray-200 text-xs font-bold px-2 py-1 rounded text-gray-700 block w-max mb-2">HOME</span>
            <p className="font-medium text-gray-900">User Name</p>
            <p className="text-gray-500 text-sm mt-1">123 Layout, Second Floor<br/>Opposite Tech Park, Bangalore 560001</p>
          </div>
          <button className="text-red-600 text-sm font-semibold hover:underline">Change</button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-3xl p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Select Payment Method</h2>
        
        <div className="space-y-4 mb-10">
          <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-colors ${paymentMethod === 'UPI' ? 'border-red-500 bg-red-50/50' : 'border-gray-100 hover:border-gray-200'}`}>
            <div className="flex items-center gap-4">
              <input type="radio" name="payment" checked={paymentMethod === 'UPI'} onChange={() => setPaymentMethod('UPI')} className="accent-red-500 w-5 h-5" />
              <div className="font-medium text-gray-900">Razorpay / UPI</div>
            </div>
            <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" alt="UPI" className="h-4" />
          </label>
          
          <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-colors ${paymentMethod === 'CARD' ? 'border-red-500 bg-red-50/50' : 'border-gray-100 hover:border-gray-200'}`}>
            <div className="flex items-center gap-4">
              <input type="radio" name="payment" checked={paymentMethod === 'CARD'} onChange={() => setPaymentMethod('CARD')} className="accent-red-500 w-5 h-5" />
              <div className="font-medium text-gray-900">Credit / Debit Card</div>
            </div>
            <CreditCard className="text-gray-400" />
          </label>
          
          <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-colors ${paymentMethod === 'WALLET' ? 'border-red-500 bg-red-50/50' : 'border-gray-100 hover:border-gray-200'}`}>
            <div className="flex items-center gap-4">
              <input type="radio" name="payment" checked={paymentMethod === 'WALLET'} onChange={() => setPaymentMethod('WALLET')} className="accent-red-500 w-5 h-5" />
              <div className="font-medium text-gray-900">FoodRush Wallet Coins</div>
            </div>
            <Wallet className="text-yellow-500" />
          </label>
        </div>
        
        <button 
          onClick={handlePayment}
          disabled={orderState === 'PROCESSING'}
          className="w-full bg-black text-white hover:bg-gray-800 disabled:bg-gray-400 rounded-xl py-4 font-bold text-lg transition-all"
        >
          {orderState === 'PROCESSING' ? 'Processing Secure Payment...' : 'Pay ₹1062 securely'}
        </button>
      </div>
    </div>
  );
}
