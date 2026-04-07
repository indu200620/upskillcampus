import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import { LayoutDashboard, ListOrdered, Utensils, Settings, LogOut, Bell, Zap, Wallet } from 'lucide-react';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FoodRush Partner Dashboard",
  description: "Manage your restaurant on FoodRush",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 flex h-screen overflow-hidden`}>
        
        {/* Sidebar */}
        <aside className="w-64 bg-zinc-950 text-white flex flex-col h-full flex-shrink-0">
          <div className="h-20 flex items-center px-6 border-b border-zinc-800">
            <span className="text-2xl font-extrabold text-red-500 tracking-tight flex items-center gap-1">
              <Zap className="w-5 h-5 fill-red-500" />FoodRush<span className="text-white text-sm ml-1">Partner</span>
            </span>
          </div>
          
          <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
            <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-600 text-white font-medium hover:bg-red-500 transition-colors">
              <LayoutDashboard className="w-5 h-5" /> Dashboard
            </Link>
            <Link href="/orders" className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 font-medium hover:bg-zinc-800 hover:text-white transition-colors">
              <ListOrdered className="w-5 h-5" /> Live Orders 
              <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">3</span>
            </Link>
            <Link href="/menu" className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 font-medium hover:bg-zinc-800 hover:text-white transition-colors">
              <Utensils className="w-5 h-5" /> Menu Management
            </Link>
            <Link href="/payouts" className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 font-medium hover:bg-zinc-800 hover:text-white transition-colors">
              <Wallet className="w-5 h-5" /> Payouts
            </Link>
            <Link href="/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 font-medium hover:bg-zinc-800 hover:text-white transition-colors">
              <Settings className="w-5 h-5" /> Settings
            </Link>
          </nav>
          
          <div className="p-4 border-t border-zinc-800">
            <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-zinc-400 font-medium hover:bg-zinc-800 hover:text-white transition-colors">
              <LogOut className="w-5 h-5" /> Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          {/* Top Header */}
          <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 flex-shrink-0">
            <h2 className="text-xl font-bold text-gray-800">Restaurant Overview</h2>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-sm font-bold text-gray-700">Accepting Orders</span>
              </div>
              
              <button className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
                <Bell className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              
              <div className="w-10 h-10 rounded-full bg-red-100 border border-red-200 flex items-center justify-center text-red-600 font-bold">
                FR
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
