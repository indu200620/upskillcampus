'use client';

import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/home/Hero';
import FoodCarousel from '@/components/home/FoodCarousel';
import Categories from '@/components/home/Categories';
import HowItWorks from '@/components/home/HowItWorks';
import RestaurantPartner from '@/components/home/RestaurantPartner';
import StatsBar from '@/components/home/StatsBar';
import FAQ from '@/components/home/FAQ';
import AppDownload from '@/components/home/AppDownload';
import CTABanner from '@/components/home/CTABanner';
import CallToAction from '@/components/home/CallToAction';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-red-200">
      <Navbar />
      <Hero />
      <FoodCarousel />
      <Categories />
      <HowItWorks />
      <RestaurantPartner />
      <StatsBar />
      <FAQ />
      <AppDownload />
      <CTABanner />
      <CallToAction />
      <Footer />
    </main>
  );
}
