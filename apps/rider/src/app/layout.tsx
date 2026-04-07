import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import { Compass, Clock, Wallet, UserCircle2, Zap } from 'lucide-react';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FoodRush Rider Dashboard",
  description: "Rider PWA interface for FoodRush",
  manifest: "/manifest.json",
  themeColor: "#000000"
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 flex flex-col h-[100dvh] overflow-hidden sm:max-w-md sm:mx-auto sm:border-x sm:border-gray-200 sm:shadow-2xl`}>
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto pb-20 relative bg-gray-100">
          {children}
        </main>

        {/* Bottom PWA Navigation Bar */}
        <nav className="h-16 bg-white border-t border-gray-200 flex justify-around items-center px-2 flex-shrink-0 absolute bottom-0 w-full sm:max-w-md z-50 pb-safe">
          <Link href="/" className="flex flex-col items-center gap-1 text-red-600 w-16">
            <Compass className="w-6 h-6" />
            <span className="text-[10px] font-bold">Active</span>
          </Link>
          <Link href="/history" className="flex flex-col items-center gap-1 text-gray-500 hover:text-gray-900 w-16">
            <Clock className="w-6 h-6" />
            <span className="text-[10px] font-bold">History</span>
          </Link>
          <Link href="/earnings" className="flex flex-col items-center gap-1 text-gray-500 hover:text-gray-900 w-16">
            <Wallet className="w-6 h-6" />
            <span className="text-[10px] font-bold">Earnings</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center gap-1 text-gray-500 hover:text-gray-900 w-16">
            <UserCircle2 className="w-6 h-6" />
            <span className="text-[10px] font-bold">Profile</span>
          </Link>
        </nav>
      </body>
    </html>
  );
}
