import React from 'react';
import { CheckCircle, Clock, Shield, Heart, Brain, Zap } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <CheckCircle className="text-green-500" size={40} />,
      title: "Método Científico",
      description: "Baseado em estudos científicos comprovados e aprovado por nutricionistas."
    },
    {
      icon: <Clock className="text-blue-500" size={40} />,
      title: "Apenas 15 minutos/dia",
      description: "Dedique apenas 15 minutos do seu dia para seguir nosso método revolucionário."
    },
    {
      icon: <Heart className="text-red-500" size={40} />,
      title: "Melhora a Saúde",
      description: "Além de emagrecer, você melhora sua saúde cardiovascular e bem-estar geral."
    },
    {
      icon: <Brain className="text-purple-500" size={40} />,
      title: "Muda sua Mentalidade",
      description: "Transforme sua relação com a comida e desenvolva hábitos saudáveis para a vida."
    },
    {
      icon: <Zap className="text-yellow-500" size={40} />,
      title: "Resultados Rápidos",
      description: "Veja os primeiros resultados já na primeira semana de aplicação do método."
    },
    {
      icon: <Shield className="text-indigo-500" size={40} />,
      title: "100% Natural",
      description: "Sem remédios, sem suplementos caros, apenas técnicas naturais e eficazes."
    }
  ];

  return (
    <section id="beneficios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Por que nosso método é{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
              revolucionário?
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Desenvolvemos uma abordagem única que combina ciência, praticidade e resultados comprovados.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-2xl hover:from-pink-50 hover:to-purple-50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;