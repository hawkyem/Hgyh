import { Battery, Sun, Zap, Phone } from 'lucide-react';

interface BottomNavProps {
  currentSection: string;
  setCurrentSection: (section: string) => void;
}

const BottomNav = ({ currentSection, setCurrentSection }: BottomNavProps) => {
  const navItems = [
    { id: 'batteries', label: 'البطاريات', icon: Battery },
    { id: 'solar', label: 'الألواح الشمسية', icon: Sun },
    { id: 'inverters', label: 'محولات الطاقة', icon: Zap },
    { id: 'contact', label: 'اتصل بنا', icon: Phone },
  ];

  return (
    <nav className="bg-gradient-to-r from-green-700 via-green-600 to-emerald-600 border-t-4 border-yellow-400 shadow-2xl sticky bottom-0 z-30">
      <div className="grid grid-cols-4 gap-1 p-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentSection === item.id || (currentSection === 'home' && item.id === 'batteries');

          return (
            <button
              key={item.id}
              onClick={() => setCurrentSection(item.id)}
              className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 ${
                isActive
                  ? 'bg-yellow-400 text-green-900 shadow-lg scale-105'
                  : 'text-white hover:bg-green-500'
              }`}
            >
              <Icon className={`w-6 h-6 mb-1 transition-transform ${isActive ? 'animate-bounce' : ''}`} />
              <span className="text-xs font-semibold">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
