import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'InitiateCheckout');
    }
    window.open('https://pay.kiwify.com.br/TT2pUtP', '_blank');
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Floating CTA Button */}
      <div className="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-4 md:w-auto">
        <button
          onClick={handleCTAClick}
          className="w-full md:w-auto bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-bold hover:from-pink-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-xl animate-pulse"
        >
          🚀 GARANTIR MINHA VAGA - R$ 19,90
        </button>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-20 right-4 bg-gray-600 text-white p-3 rounded-full hover:bg-gray-700 transition-colors shadow-lg z-40 md:bottom-4"
      >
        <ArrowUp size={20} />
      </button>
    </>
  );
};

export default FloatingCTA;