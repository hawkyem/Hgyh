import { X, Home, Info, Shield, Settings, Users, Package, FileText, BarChart } from 'lucide-react';
import { useEffect, useState } from 'react';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onAdminClick: () => void;
}

const SideMenu = ({ isOpen, onClose, onAdminClick }: SideMenuProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setIsVisible(true), 10);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  const menuItems = [
    { icon: Home, label: 'الرئيسية', action: onClose },
    { icon: Info, label: 'عن الشركة', action: onClose },
    { icon: Package, label: 'منتجاتنا', action: onClose },
    { icon: Users, label: 'عملاؤنا', action: onClose },
    { icon: FileText, label: 'المدونة', action: onClose },
    { icon: BarChart, label: 'الإحصائيات', action: onClose },
    { icon: Settings, label: 'الإعدادات', action: onClose },
    { icon: Shield, label: 'لوحة الإدارة', action: () => { onClose(); onAdminClick(); } },
  ];

  if (!isOpen) return null;

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      <div
        className={`fixed left-0 top-0 bottom-0 w-80 bg-gradient-to-b from-green-700 via-green-600 to-emerald-600 z-50 shadow-2xl transition-transform duration-500 ease-out ${
          isVisible ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          transform: isVisible ? 'translateX(0) rotateY(0deg)' : 'translateX(-100%) rotateY(-15deg)',
          transformOrigin: 'left center',
        }}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-white/20">
            <h2 className="text-2xl font-bold text-white">القائمة الرئيسية</h2>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 p-2 rounded-full transition-all duration-300 hover:rotate-90"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={item.action}
                  className="w-full flex items-center gap-4 p-4 text-white rounded-xl hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:translate-x-2"
                  style={{
                    animation: isVisible ? `slideIn 0.3s ease-out ${index * 0.05}s forwards` : 'none',
                    opacity: 0,
                  }}
                >
                  <div className="bg-yellow-400 p-2 rounded-lg">
                    <Icon className="w-6 h-6 text-green-900" />
                  </div>
                  <span className="text-lg font-semibold">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-6 border-t border-white/20 bg-green-800/30">
            <p className="text-white text-center text-sm opacity-80">
              القوة الخضراء للطاقة المتجددة
            </p>
            <p className="text-white text-center text-xs opacity-60 mt-1">
              v1.0.0
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
};

export default SideMenu;
