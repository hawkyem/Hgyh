import { Battery, CheckCircle, Star } from 'lucide-react';

const BatteriesSection = () => {
  const batteries = [
    {
      id: 1,
      name: 'بطارية ليثيوم 200 أمبير',
      capacity: '200Ah',
      voltage: '12V',
      price: '5000 ريال',
      image: 'https://images.pexels.com/photos/414628/pexels-photo-414628.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['عمر افتراضي طويل', 'شحن سريع', 'كفاءة عالية'],
    },
    {
      id: 2,
      name: 'بطارية جل 150 أمبير',
      capacity: '150Ah',
      voltage: '12V',
      price: '3500 ريال',
      image: 'https://images.pexels.com/photos/9800024/pexels-photo-9800024.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['صيانة منخفضة', 'أداء موثوق', 'مقاومة للحرارة'],
    },
    {
      id: 3,
      name: 'بطارية AGM 100 أمبير',
      capacity: '100Ah',
      voltage: '12V',
      price: '2500 ريال',
      image: 'https://images.pexels.com/photos/110844/pexels-photo-110844.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['مقاومة للاهتزاز', 'عمر طويل', 'آمنة'],
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-20">
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 text-white">
        <div className="flex items-center gap-3">
          <Battery className="w-12 h-12" />
          <div>
            <h1 className="text-2xl font-bold">البطاريات الشمسية</h1>
            <p className="text-sm opacity-90">أفضل حلول تخزين الطاقة</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {batteries.map((battery, index) => (
          <div
            key={battery.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
            style={{
              animation: `fadeInUp 0.5s ease-out ${index * 0.1}s forwards`,
              opacity: 0,
            }}
          >
            <div className="relative h-48">
              <img
                src={battery.image}
                alt={battery.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-yellow-400 text-green-900 px-3 py-1 rounded-full font-bold text-sm flex items-center gap-1">
                <Star className="w-4 h-4" fill="currentColor" />
                مميز
              </div>
            </div>

            <div className="p-4">
              <h3 className="text-xl font-bold text-green-800 mb-2">{battery.name}</h3>

              <div className="flex gap-4 mb-3">
                <div className="bg-green-100 px-3 py-1 rounded-lg">
                  <span className="text-sm text-green-800 font-semibold">{battery.capacity}</span>
                </div>
                <div className="bg-green-100 px-3 py-1 rounded-lg">
                  <span className="text-sm text-green-800 font-semibold">{battery.voltage}</span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                {battery.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t">
                <span className="text-2xl font-bold text-green-700">{battery.price}</span>
                <button className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105">
                  اطلب الآن
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default BatteriesSection;
