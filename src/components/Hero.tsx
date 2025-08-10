import React from 'react';
import { Star, Clock, Users, TrendingDown } from 'lucide-react';

const Hero = () => {
  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'InitiateCheckout');
    }
    window.open('https://pay.kiwify.com.br/TT2pUtP', '_blank');
  };

  return (
    <section className="pt-16 pb-20 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              🔥 PROMOÇÃO ESPECIAL - Por tempo limitado!
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Perca até{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
                15kg em 60 dias
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Descubra o método revolucionário que já transformou a vida de mais de 50.000 pessoas. 
              Sem dietas malucas, sem exercícios extremos, apenas resultados reais e duradouros.
            </p>

            <div className="flex flex-wrap gap-6 justify-center lg:justify-start mb-8">
              <div className="flex items-center text-gray-700">
                <Star className="text-yellow-400 mr-2" size={20} />
                <span className="font-semibold">4.9/5 estrelas</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Users className="text-green-500 mr-2" size={20} />
                <span className="font-semibold">50.000+ pessoas</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Clock className="text-blue-500 mr-2" size={20} />
                <span className="font-semibold">Apenas 60 dias</span>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleCTAClick}
                className="w-full lg:w-auto bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:from-pink-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-xl"
              >
                🚀 COMEÇAR MINHA TRANSFORMAÇÃO
              </button>
              
              <div className="flex items-center justify-center lg:justify-start text-sm text-gray-500">
                <span>✅ Garantia de 7 dias ou seu dinheiro de volta</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.pexels.com/photos/6740820/pexels-photo-6740820.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Transformação de 60 dias"
                className="w-full rounded-2xl shadow-2xl"
              />
              
              <div className="absolute -top-4 -right-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm transform rotate-12">
                -15kg em 60 dias!
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-green-500 text-white px-4 py-2 rounded-full font-bold text-sm">
                ✅ Resultado Real
              </div>
            </div>
            
            <div className="absolute top-1/2 -right-8 transform -translate-y-1/2 bg-white p-4 rounded-xl shadow-lg border">
              <div className="flex items-center space-x-3">
                <TrendingDown className="text-green-500" size={24} />
                <div>
                  <div className="font-bold text-gray-900">-15kg</div>
                  <div className="text-sm text-gray-500">Em 60 dias</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;