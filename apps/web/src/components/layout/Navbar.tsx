'use client';

import Link from 'next/link';
import { Menu, X, ShoppingBag, User, Zap, Globe, Gift, Coins } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState('EN');
  const [langOpen, setLangOpen] = useState(false);
  const cartCount = 0;

  return (
    <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <span className="text-3xl font-extrabold text-red-500 tracking-tight flex items-center gap-1">
                <Zap className="w-7 h-7 fill-red-500 text-red-500" />
                FoodRush
              </span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/restaurant/login" className="text-gray-700 hover:text-red-500 font-medium transition-colors">Add Restaurant</Link>
            <Link href="/rider/login" className="text-gray-700 hover:text-red-500 font-medium transition-colors">Become a Rider</Link>
            <Link href="/refer" className="text-gray-700 hover:text-red-500 font-medium transition-colors flex items-center gap-1">
              <Gift className="w-4 h-4" /> Refer & Earn
            </Link>
            <Link href="/coins" className="text-gray-700 hover:text-red-500 font-medium transition-colors flex items-center gap-1">
              <Coins className="w-4 h-4" /> FoodRush Coin
            </Link>
            
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 text-gray-700 hover:text-red-500 font-medium transition-colors px-2 py-1 rounded-lg hover:bg-red-50"
              >
                <Globe className="w-4 h-4" />
                <span className="text-sm">{lang}</span>
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-xl shadow-xl py-1 min-w-[120px] z-50">
                  <button onClick={() => { setLang('EN'); setLangOpen(false); }} className="block w-full text-left px-4 py-2 text-sm hover:bg-red-50 hover:text-red-600 font-medium">English</button>
                  <button onClick={() => { setLang('HI'); setLangOpen(false); }} className="block w-full text-left px-4 py-2 text-sm hover:bg-red-50 hover:text-red-600 font-medium">हिंदी</button>
                </div>
              )}
            </div>
            
            <div className="flex items-center space-x-4 border-l border-gray-200 pl-6">
              <Link href="/cart" className="text-gray-700 hover:text-red-500 flex items-center gap-2 font-medium relative">
                <ShoppingBag className="w-5 h-5" /> 
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{cartCount}</span>
              </Link>
              <Link href="/login" className="bg-black text-white px-6 py-2.5 rounded-full hover:bg-gray-800 transition-colors flex items-center gap-2 font-medium shadow-md hover:shadow-lg">
                <User className="w-4 h-4" /> Sign In
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-red-500 focus:outline-none p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-4">
            <Link href="/restaurant/login" className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg">Add Restaurant</Link>
            <Link href="/rider/login" className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg">Become a Rider</Link>
            <Link href="/refer" className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg flex items-center gap-2"><Gift className="w-4 h-4" /> Refer & Earn</Link>
            <Link href="/coins" className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg flex items-center gap-2"><Coins className="w-4 h-4" /> FoodRush Coin</Link>
            <div className="flex gap-2 px-3">
              <button onClick={() => setLang('EN')} className={`px-3 py-1 rounded-full text-sm font-bold ${lang === 'EN' ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600'}`}>English</button>
              <button onClick={() => setLang('HI')} className={`px-3 py-1 rounded-full text-sm font-bold ${lang === 'HI' ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600'}`}>हिंदी</button>
            </div>
            <hr className="my-2" />
            <Link href="/cart" className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg flex items-center gap-2"><ShoppingBag className="w-4 h-4" /> Cart ({cartCount})</Link>
            <Link href="/login" className="block px-3 py-3 text-base font-medium bg-black text-white rounded-lg text-center">Sign In</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
