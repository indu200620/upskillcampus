import Link from 'next/link';
import { Zap, Phone, Mail, MapPin, Instagram, Facebook, Twitter, Youtube, Download } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <span className="text-4xl font-extrabold text-white tracking-tight flex items-center gap-2">
                <Zap className="w-8 h-8 fill-red-500 text-red-500" />
                FoodRush
              </span>
            </Link>
            <p className="text-zinc-400 leading-relaxed mb-6">
              Zero commission food delivery built for restaurants and customers. Fair pricing, happy eating.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <a href="tel:+911800123456" className="flex items-center gap-2 text-zinc-400 hover:text-red-400 transition-colors">
                <Phone className="w-4 h-4" /> +91 1800-123-456
              </a>
              <a href="mailto:customer@foodrush.com" className="flex items-center gap-2 text-zinc-400 hover:text-red-400 transition-colors">
                <Mail className="w-4 h-4" /> customer@foodrush.com
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 bg-zinc-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-zinc-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-zinc-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-zinc-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-zinc-100">FoodRush</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-zinc-400 hover:text-red-400 transition-colors">About Us</Link></li>
              <li><Link href="/careers" className="text-zinc-400 hover:text-red-400 transition-colors">Careers</Link></li>
              <li><Link href="/blog" className="text-zinc-400 hover:text-red-400 transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-zinc-400 hover:text-red-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* For Partners */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-zinc-100">For Partners</h4>
            <ul className="space-y-4">
              <li><Link href="/restaurant/login" className="text-zinc-400 hover:text-red-400 transition-colors">Add Restaurant</Link></li>
              <li><Link href="/restaurant/login" className="text-zinc-400 hover:text-red-400 transition-colors">Restaurant Login</Link></li>
              <li><Link href="/rider/login" className="text-zinc-400 hover:text-red-400 transition-colors">Become a Rider</Link></li>
              <li><Link href="/rider/login" className="text-zinc-400 hover:text-red-400 transition-colors">Rider Login</Link></li>
            </ul>
          </div>

          {/* Legal & Apps */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-zinc-100">Legal</h4>
            <ul className="space-y-4 mb-8">
              <li><Link href="/terms" className="text-zinc-400 hover:text-red-400 transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="text-zinc-400 hover:text-red-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/refunds" className="text-zinc-400 hover:text-red-400 transition-colors">Refund Policy</Link></li>
            </ul>
            <h4 className="text-lg font-bold mb-4 text-zinc-100">Download Apps</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-zinc-400 hover:text-red-400 transition-colors flex items-center gap-2"><Download className="w-4 h-4" /> Customer App</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-red-400 transition-colors flex items-center gap-2"><Download className="w-4 h-4" /> Rider App</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-red-400 transition-colors flex items-center gap-2"><Download className="w-4 h-4" /> Restaurant App</a></li>
            </ul>
          </div>
        </div>

        {/* Office Addresses */}
        <div className="border-t border-zinc-800 pt-10 mb-10">
          <h4 className="text-lg font-bold text-zinc-100 mb-6">Our Offices</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
              <div>
                <p className="font-bold text-zinc-200 mb-1">FoodRush Mumbai</p>
                <p className="text-zinc-500 text-sm">WeWork BKC, G Block, Bandra Kurla Complex, Mumbai 400051</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
              <div>
                <p className="font-bold text-zinc-200 mb-1">FoodRush Bangalore</p>
                <p className="text-zinc-500 text-sm">Prestige Trade Tower, 3rd Floor, Palace Road, Bangalore 560001</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
              <div>
                <p className="font-bold text-zinc-200 mb-1">FoodRush Kolkata</p>
                <p className="text-zinc-500 text-sm">Eco Centre, 7th Floor, EM Bypass, New Town, Kolkata 700156</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-zinc-500 text-sm">© 2025 FoodRush Technologies Pvt. Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
