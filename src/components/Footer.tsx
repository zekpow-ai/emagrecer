import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-pink-400 mb-4">EmagreçaJá</h3>
            <p className="text-gray-300 leading-relaxed">
              Transformamos vidas há mais de 5 anos. Mais de 50.000 pessoas já conseguiram 
              seus resultados com nosso método revolucionário.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Importantes</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#beneficios" className="hover:text-pink-400 transition-colors">Benefícios</a></li>
              <li><a href="#depoimentos" className="hover:text-pink-400 transition-colors">Depoimentos</a></li>
              <li><a href="#garantia" className="hover:text-pink-400 transition-colors">Garantia</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Suporte</h4>
            <ul className="space-y-2 text-gray-300">
              <li>📧 suporte@emagrecaja.com.br</li>
              <li>📱 WhatsApp: (11) 99999-9999</li>
              <li>🕒 Atendimento: 24/7</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8">
          <div className="text-center text-gray-300">
            <p className="mb-4">
              © 2024 EmagreçaJá. Todos os direitos reservados.
            </p>
            <p className="text-sm">
              Feito com <Heart className="inline text-pink-400" size={16} /> para transformar vidas
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;