import { Zap, Shield, Gauge, Award } from 'lucide-react';

const InvertersSection = () => {
  const inverters = [
    {
      id: 1,
      name: 'محول 5000 واط',
      power: '5000W',
      type: 'هجين',
      voltage: '48V',
      price: '4500 ريال',
      image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['MPPT متقدم', 'حماية متعددة', 'شاشة LCD'],
    },
    {
      id: 2,
      name: 'محول 3000 واط',
      power: '3000W',
      type: 'أون جريد',
      voltage: '24V',
      price: '3200 ريال',
      image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['كفاءة عالية', 'مراقبة WiFi', 'تركيب سهل'],
    },
    {
      id: 3,
      name: 'محول 2000 واط',
      power: '2000W',
      type: 'أوف جريد',
      voltage: '12V',
      price: '2100 ريال',
      image: 'https://images.pexels.com/photos/325944/pexels-photo-325944.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['موجة نقية', 'صامت', 'موفر للطاقة'],
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-20">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
        <div className="flex items-center gap-3">
          <Zap className="w-12 h-12" />
          <div>
            <h1 className="text-2xl font-bold">محولات الطاقة</h1>
            <p className="text-sm opacity-90">تقنية متقدمة وموثوقة</p>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-6 text-white mb-6 shadow-xl">
          <h2 className="text-xl font-bold mb-3">لماذا محولاتنا؟</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6" />
              <span className="text-sm">حماية كاملة</span>
            </div>
            <div className="flex items-center gap-2">
              <Gauge className="w-6 h-6" />
              <span className="text-sm">أداء عالي</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-6 h-6" />
              <span className="text-sm">ضمان 5 سنوات</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6" />
              <span className="text-sm">كفاءة 96%</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {inverters.map((inverter, index) => (
            <div
              key={inverter.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              style={{
                animation: `fadeInScale 0.5s ease-out ${index * 0.1}s forwards`,
                opacity: 0,
              }}
            >
              <div className="relative h-40">
                <img
                  src={inverter.image}
                  alt={inverter.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm font-bold text-blue-600">{inverter.type}</span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{inverter.name}</h3>

                <div className="flex gap-2 mb-3">
                  <div className="bg-blue-100 px-3 py-1 rounded-lg">
                    <span className="text-sm text-blue-800 font-semibold">{inverter.power}</span>
                  </div>
                  <div className="bg-purple-100 px-3 py-1 rounded-lg">
                    <span className="text-sm text-purple-800 font-semibold">{inverter.voltage}</span>
                  </div>
                </div>

                <div className="space-y-1 mb-4">
                  {inverter.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t">
                  <span className="text-2xl font-bold text-blue-700">{inverter.price}</span>
                  <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105">
                    استفسر الآن
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default InvertersSection;
