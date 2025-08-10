import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Maria Silva",
      age: "34 anos",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200",
      text: "Perdi 16kg em 58 dias! Não acreditava que seria possível. O método é realmente revolucionário e mudou completamente minha relação com a comida. Hoje me sinto mais confiante e saudável.",
      rating: 5,
      weight: "16kg perdidos"
    },
    {
      name: "João Santos",
      age: "42 anos",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200",
      text: "Como homem, sempre achei difícil emagrecer. Mas com esse método consegui perder 14kg em apenas 52 dias. Minha esposa ficou impressionada! Recomendo para todos os amigos.",
      rating: 5,
      weight: "14kg perdidos"
    },
    {
      name: "Ana Costa",
      age: "29 anos",
      image: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200",
      text: "Depois da gravidez, estava com 20kg a mais. Em 60 dias consegui perder 18kg! Me sinto incrível, com energia e autoestima lá em cima. Obrigada por mudarem minha vida!",
      rating: 5,
      weight: "18kg perdidos"
    },
    {
      name: "Carlos Oliveira",
      age: "38 anos",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200",
      text: "Sou executivo e sempre alegava falta de tempo. Mas o método requer apenas 15 minutos por dia! Perdi 12kg em 48 dias e minha produtividade no trabalho até melhorou.",
      rating: 5,
      weight: "12kg perdidos"
    },
    {
      name: "Lucia Ferreira",
      age: "45 anos",
      image: "https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=200",
      text: "Aos 45 anos achei que seria impossível emagrecer. Estava enganada! Perdi 13kg em 55 dias e me sinto 10 anos mais jovem. Esse método realmente funciona em qualquer idade!",
      rating: 5,
      weight: "13kg perdidos"
    },
    {
      name: "Pedro Rocha",
      age: "31 anos",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200",
      text: "Tentei várias dietas antes, mas nada funcionava. Com esse método perdi 15kg em 60 dias e aprendi a manter o peso. Nunca mais vou precisar fazer dieta maluca!",
      rating: 5,
      weight: "15kg perdidos"
    }
  ];

  return (
    <section id="depoimentos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            O que nossos clientes{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
              estão dizendo
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Milhares de pessoas já transformaram suas vidas. Veja alguns depoimentos reais:
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.age}</p>
                </div>
              </div>

              <div className="flex items-center mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={16} />
                ))}
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed">{testimonial.text}</p>

              <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg p-3 text-center">
                <p className="font-bold text-pink-600">{testimonial.weight}</p>
                <p className="text-sm text-gray-600">em até 60 dias</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center bg-yellow-100 text-yellow-800 px-6 py-3 rounded-full text-lg font-medium">
            ⭐ 4.9/5 estrelas - Mais de 10.000 avaliações
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;