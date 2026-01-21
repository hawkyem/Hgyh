import { Sun, Zap, Award, TrendingUp } from 'lucide-react';

const SolarPanelsSection = () => {
  const panels = [
    {
      id: 1,
      name: 'لوح شمسي 550 واط',
      power: '550W',
      efficiency: '22%',
      price: '1200 ريال',
      image: 'https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg?auto=compress&cs=tinysrgb&w=400',
      warranty: '25 سنة',
    },
    {
      id: 2,
      name: 'لوح شمسي 450 واط',
      power: '450W',
      efficiency: '21%',
      price: '950 ريال',
      image: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=400',
      warranty: '25 سنة',
    },
    {
      id: 3,
      name: 'لوح شمسي 330 واط',
      power: '330W',
      efficiency: '20%',
      price: '700 ريال',
      image: 'https://images.pexels.com/photos/159397/solar-panel-array-power-sun-electricity-159397.jpeg?auto=compress&cs=tinysrgb&w=400',
      warranty: '20 سنة',
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-20">
      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-6 text-white">
        <div className="flex items-center gap-3">
          <Sun className="w-12 h-12" />
          <div>
            <h1 className="text-2xl font-bold">الألواح الشمسية</h1>
            <p className="text-sm opacity-90">طاقة نظيفة ومستدامة</p>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl p-4 text-white shadow-lg">
            <Zap className="w-8 h-8 mb-2" />
            <div className="text-2xl font-bold">1000+</div>
            <div className="text-xs opacity-90">لوح مركّب</div>
          </div>
          <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl p-4 text-white shadow-lg">
            <TrendingUp className="w-8 h-8 mb-2" />
            <div className="text-2xl font-bold">99%</div>
            <div className="text-xs opacity-90">رضا العملاء</div>
          </div>
        </div>

        <div className="space-y-4">
          {panels.map((panel, index) => (
            <div
              key={panel.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              style={{
                animation: `slideInRight 0.5s ease-out ${index * 0.15}s forwards`,
                opacity: 0,
              }}
            >
              <div className="flex gap-4 p-4">
                <div className="w-32 h-32 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={panel.image}
                    alt={panel.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bold text-gray-800">{panel.name}</h3>
                    <Award className="w-5 h-5 text-yellow-500" fill="currentColor" />
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="bg-yellow-100 px-2 py-1 rounded text-xs font-semibold text-yellow-800">
                        {panel.power}
                      </div>
                      <div className="bg-green-100 px-2 py-1 rounded text-xs font-semibold text-green-800">
                        كفاءة {panel.efficiency}
                      </div>
                    </div>
                    <p className="text-xs text-gray-600">ضمان {panel.warranty}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-green-700">{panel.price}</span>
                    <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm hover:shadow-lg transition-all duration-300 hover:scale-105">
                      اطلب
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};

export default SolarPanelsSection;
