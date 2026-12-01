import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Profile from '../components/Profile';
import ValuesStrip from '../components/ValuesStrip';
import Approach from '../components/Approach';
import Specialties from '../components/Specialties';
import PricingAndCabinet from '../components/PricingAndCabinet';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-cream-50 text-olive-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-olive-700 focus:text-cream-50 focus:px-4 focus:py-2 focus:rounded-full focus:text-sm focus:font-medium focus:shadow-lg"
      >
        Aller au contenu principal
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <Profile />
        <ValuesStrip />
        <Approach />
        <Specialties />
        <PricingAndCabinet />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
