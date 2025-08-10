import React from 'react';
import { Shield, RefreshCw, Heart } from 'lucide-react';

const Guarantee = () => {
  return (
    <section id="garantia" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nossa{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
              Garantia Total
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Estamos tão confiantes no nosso método que oferecemos uma garantia incondicional
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
            <Shield className="text-blue-600 mx-auto mb-4" size={48} />
            <h3 className="text-xl font-bold text-gray-900 mb-4">7 Dias de Garantia</h3>
            <p className="text-gray-700">
              Se dentro de 7 dias você não estiver satisfeito(a), devolvemos 100% do seu dinheiro
            </p>
          </div>

          <div className="text-center p-8 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl">
            <RefreshCw className="text-green-600 mx-auto mb-4" size={48} />
            <h3 className="text-xl font-bold text-gray-900 mb-4">Sem Perguntas</h3>
            <p className="text-gray-700">
              Não fazemos perguntas complicadas. Não gostou? É só solicitar o reembolso
            </p>
          </div>

          <div className="text-center p-8 bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl">
            <Heart className="text-pink-600 mx-auto mb-4" size={48} />
            <h3 className="text-xl font-bold text-gray-900 mb-4">Risco Zero</h3>
            <p className="text-gray-700">
              Você não tem nada a perder e uma vida nova para ganhar. O risco é totalmente nosso!
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Por que oferecemos essa garantia?
          </h3>
          <p className="text-lg text-gray-700 mb-6 max-w-3xl mx-auto">
            Porque sabemos que nosso método funciona! Mais de 50.000 pessoas já transformaram suas vidas 
            com nosso sistema. Temos certeza absoluta de que você também conseguirá resultados incríveis.
          </p>
          
          <div className="bg-white rounded-lg p-6 inline-block shadow-lg">
            <p className="text-xl font-bold text-gray-900 mb-2">
              Nossa Taxa de Satisfação:
            </p>
            <p className="text-4xl font-bold text-green-600">98.7%</p>
            <p className="text-gray-600">dos nossos clientes recomendam</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;