import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "O método realmente funciona em apenas 60 dias?",
      answer: "Sim! Nosso método foi desenvolvido com base em estudos científicos e já foi testado por mais de 50.000 pessoas. A maioria dos nossos clientes vê os primeiros resultados já na primeira semana, e resultados significativos em até 60 dias."
    },
    {
      question: "Preciso fazer dietas restritivas ou exercícios pesados?",
      answer: "Não! Nosso método não exige dietas malucas nem exercícios extremos. Você aprenderá a fazer escolhas alimentares inteligentes e seguir uma rotina de apenas 15 minutos por dia de atividades práticas."
    },
    {
      question: "É seguro para pessoas com problemas de saúde?",
      answer: "Nosso método é 100% natural e seguro. No entanto, sempre recomendamos consultar seu médico antes de iniciar qualquer programa de emagrecimento, especialmente se você tem condições médicas específicas."
    },
    {
      question: "Funciona para homens e mulheres de qualquer idade?",
      answer: "Sim! Nosso método funciona para pessoas de 18 a 80 anos, tanto homens quanto mulheres. Temos casos de sucesso em todas as faixas etárias, adaptando-se ao metabolismo de cada pessoa."
    },
    {
      question: "Quanto tempo tenho acesso ao material?",
      answer: "Você tem acesso vitalício ao método! Uma vez adquirido, o conteúdo é seu para sempre. Também incluímos atualizações gratuitas quando disponíveis."
    },
    {
      question: "E se eu não conseguir seguir o método?",
      answer: "Oferecemos suporte completo via WhatsApp e um grupo VIP no Telegram. Além disso, o método é simples e prático, desenvolvido para ser seguido por qualquer pessoa, mesmo com rotina corrida."
    },
    {
      question: "A garantia é real?",
      answer: "Absolutamente! Oferecemos 7 dias de garantia incondicional. Se você não estiver satisfeito por qualquer motivo, devolvemos 100% do seu dinheiro, sem perguntas."
    },
    {
      question: "Como recebo o material após o pagamento?",
      answer: "Imediatamente após a confirmação do pagamento, você recebe os dados de acesso por email. O processo é totalmente automático e você pode começar sua transformação na mesma hora."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Dúvidas{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
              Frequentes
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            Tire todas as suas dúvidas sobre nosso método revolucionário
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200"
            >
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="text-pink-500 flex-shrink-0" size={20} />
                ) : (
                  <ChevronDown className="text-pink-500 flex-shrink-0" size={20} />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 mb-4">
            Ainda tem dúvidas? Entre em contato conosco!
          </p>
          <div className="inline-flex items-center bg-green-100 text-green-800 px-6 py-3 rounded-full">
            📱 Suporte via WhatsApp disponível 24/7
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;