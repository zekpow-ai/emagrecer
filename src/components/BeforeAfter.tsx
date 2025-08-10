import React from 'react';

const BeforeAfter = () => {
  const transformations = [
    {
      before: "https://images.pexels.com/photos/5938392/pexels-photo-5938392.jpeg?auto=compress&cs=tinysrgb&w=400",
      after: "https://images.pexels.com/photos/6740820/pexels-photo-6740820.jpeg?auto=compress&cs=tinysrgb&w=400",
      weight: "18kg perdidos",
      time: "55 dias",
      name: "Maria"
    },
    {
      before: "https://images.pexels.com/photos/7593744/pexels-photo-7593744.jpeg?auto=compress&cs=tinysrgb&w=400",
      after: "https://images.pexels.com/photos/8436540/pexels-photo-8436540.jpeg?auto=compress&cs=tinysrgb&w=400",
      weight: "12kg perdidos",
      time: "45 dias",
      name: "João"
    },
    {
      before: "https://images.pexels.com/photos/4473796/pexels-photo-4473796.jpeg?auto=compress&cs=tinysrgb&w=400",
      after: "https://images.pexels.com/photos/6740820/pexels-photo-6740820.jpeg?auto=compress&cs=tinysrgb&w=400",
      weight: "15kg perdidos",
      time: "60 dias",
      name: "Ana"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Resultados{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
              Reais e Comprovados
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Veja as transformações incríveis de pessoas como você que decidiram mudar de vida
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {transformations.map((transformation, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <img
                      src={transformation.before}
                      alt="Antes"
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <p className="mt-2 text-sm font-medium text-gray-500">ANTES</p>
                  </div>
                  <div className="text-center">
                    <img
                      src={transformation.after}
                      alt="Depois"
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <p className="mt-2 text-sm font-medium text-gray-500">DEPOIS</p>
                  </div>
                </div>
                
                <div className="text-center">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{transformation.name}</h3>
                  <div className="flex justify-between items-center bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg p-3">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-pink-600">{transformation.weight}</p>
                      <p className="text-sm text-gray-600">perdidos</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-purple-600">{transformation.time}</p>
                      <p className="text-sm text-gray-600">de transformação</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center bg-green-100 text-green-800 px-6 py-3 rounded-full text-lg font-medium">
            ✅ Mais de 50.000 pessoas já transformaram suas vidas
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;