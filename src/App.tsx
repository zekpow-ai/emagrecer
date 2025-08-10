import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import BeforeAfter from './components/BeforeAfter';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Guarantee from './components/Guarantee';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Features />
      <BeforeAfter />
      <Testimonials />
      <Pricing />
      <Guarantee />
      <FAQ />
      <Footer />
      <FloatingCTA />
    </div>
  );
}

export default App;