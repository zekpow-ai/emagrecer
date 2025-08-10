import React from 'react';
import { Check, Clock, Gift } from 'lucide-react';

const Pricing = () => {
  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'InitiateCheckout');
    }
    window.open('https://pay.kiwify.com.br/TT2pUtP', '_blank');
  };

  const benefits = [
    "Método completo passo a passo",
    "Plano alimentar personalizado",
    "Lista de compras inteligente",
    "Receitas deliciosas e práticas",
    "Exercícios de 15 minutos/dia",
    "Suporte via WhatsApp",
    "Garantia de 7 dias",
    "Acesso imediato e vitalício",
    "Grupo VIP no Telegram",
    "Bônus exclusivos"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Oferta{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
              Especial
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            Por tempo limitado, você pode transformar sua vida por apenas:
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-red-500 to-pink-500 text-white text-center py-3">
            <div className="flex items-center justify-center">
              <Clock className="mr-2" size={20} />
              <span className="font-bold">PROMOÇÃO ESPECIAL - APENAS HOJE!</span>
            </div>
          </div>

          <div className="pt-16 p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="mb-4">
                <span className="text-2xl text-gray-500 line-through">De R$ 197,00</span>
              </div>
              <div className="mb-4">
                <span className="text-6xl md:text-7xl font-bold text-green-600">R$ 19</span>
                <span className="text-3xl text-green-600">,90</span>
              </div>
              <div className="bg-red-100 text-red-800 px-4 py-2 rounded-full inline-block mb-6">
                <Gift className="inline mr-2" size={16} />
                <span className="font-bold">90% DE DESCONTO</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">O que você vai receber:</h3>
                <div className="space-y-3">
                  {benefits.slice(0, 5).map((benefit, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="text-green-500 mr-3 flex-shrink-0" size={20} />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Bônus exclusivos:</h3>
                <div className="space-y-3">
                  {benefits.slice(5).map((benefit, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="text-green-500 mr-3 flex-shrink-0" size={20} />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={handleCTAClick}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-full text-xl font-bold hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-200 shadow-xl mb-4"
              >
                🚀 SIM, EU QUERO EMAGRECER AGORA!
              </button>
              
              <div className="text-sm text-gray-500 mb-4">
                ✅ Pagamento 100% seguro via Kiwify<br/>
                ✅ Acesso imediato após o pagamento<br/>
                ✅ Garantia de 7 dias ou seu dinheiro de volta
              </div>

              <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-4 inline-block">
                <p className="text-yellow-800 font-medium">
                  ⚠️ <strong>ATENÇÃO:</strong> Esta oferta é válida apenas por tempo limitado!<br/>
                  Após a meia-noite, o preço volta para R$ 197,00
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;