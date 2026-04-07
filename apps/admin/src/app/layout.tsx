import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import { LayoutDashboard, Users, Store, Bike, FileText, BarChart3, Settings, Zap } from 'lucide-react';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FoodRush Super Admin",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-100 flex h-screen overflow-hidden`}>
        
        {/* Admin Sidebar */}
        <aside className="w-64 bg-[#0B0D17] text-gray-300 flex flex-col h-full flex-shrink-0">
          <div className="h-20 flex items-center px-8 border-b border-gray-800">
            <span className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <Zap className="w-5 h-5 fill-red-500 text-red-500" />FoodRush<span className="text-blue-500 text-sm align-top ml-1">ADMIN</span>
            </span>
          </div>
          
          <nav className="flex-1 py-8 px-4 space-y-1 overflow-y-auto">
            <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600/10 text-blue-500 font-medium hover:bg-blue-600/20 transition-colors">
              <LayoutDashboard className="w-5 h-5" /> HQ Dashboard
            </Link>
            <div className="pt-6 pb-2 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Management</div>
            <Link href="/restaurants" className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium hover:bg-gray-800 hover:text-white transition-colors">
              <Store className="w-5 h-5" /> Restaurants <span className="ml-auto bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full">New</span>
            </Link>
            <Link href="/riders" className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium hover:bg-gray-800 hover:text-white transition-colors">
              <Bike className="w-5 h-5" /> Delivery Fleet
            </Link>
            <Link href="/users" className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium hover:bg-gray-800 hover:text-white transition-colors">
              <Users className="w-5 h-5" /> Customers
            </Link>
            <Link href="/orders" className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium hover:bg-gray-800 hover:text-white transition-colors">
              <FileText className="w-5 h-5" /> Global Orders
            </Link>
            
            <div className="pt-6 pb-2 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Reports</div>
            <Link href="/analytics" className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium hover:bg-gray-800 hover:text-white transition-colors">
              <BarChart3 className="w-5 h-5" /> Analytics & KPIs
            </Link>
          </nav>
        </aside>

        {/* Main Interface Area */}
        <div className="flex-1 flex flex-col h-full overflow-hidden w-full">
          {/* Topbar */}
          <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 flex-shrink-0 shadow-sm z-10 w-full">
            <h2 className="text-xl font-bold text-gray-800">Super Admin Control Center</h2>
            <div className="flex items-center gap-4">
              <span className="bg-blue-50 text-blue-700 font-bold px-3 py-1 rounded-full text-sm">System: Operational</span>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-800 to-black flex items-center justify-center text-white font-bold">HQ</div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto w-full p-8 relative">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
