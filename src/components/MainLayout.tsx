import { useState } from 'react';
import { Menu, X, Settings, Info, Phone, Mail } from 'lucide-react';
import Header from './Header';
import BottomNav from './BottomNav';
import BannerSlider from './BannerSlider';
import BatteriesSection from './sections/BatteriesSection';
import SolarPanelsSection from './sections/SolarPanelsSection';
import InvertersSection from './sections/InvertersSection';
import ContactSection from './sections/ContactSection';
import SideMenu from './SideMenu';

interface MainLayoutProps {
  currentSection: string;
  setCurrentSection: (section: string) => void;
  onAdminClick: () => void;
}

const MainLayout = ({ currentSection, setCurrentSection, onAdminClick }: MainLayoutProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const renderSection = () => {
    switch (currentSection) {
      case 'batteries':
        return <BatteriesSection />;
      case 'solar':
        return <SolarPanelsSection />;
      case 'inverters':
        return <InvertersSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return (
          <div className="flex-1 overflow-y-auto">
            <BannerSlider />
            <div className="p-4 space-y-4">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-green-800 mb-3">مرحباً بكم في القوة الخضراء</h2>
                <p className="text-gray-700 leading-relaxed">
                  نحن شركة رائدة في مجال حلول الطاقة المتجددة والشمسية. نوفر أفضل المنتجات والخدمات لعملائنا.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-xl p-4 text-white shadow-lg">
                  <div className="text-3xl font-bold">500+</div>
                  <div className="text-sm opacity-90">مشروع منجز</div>
                </div>
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-xl p-4 text-white shadow-lg">
                  <div className="text-3xl font-bold">1000+</div>
                  <div className="text-sm opacity-90">عميل راضٍ</div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-b from-green-50 to-white" dir="rtl">
      <Header />

      <button
        onClick={() => setMenuOpen(true)}
        className="fixed left-4 top-20 z-40 bg-gradient-to-r from-green-600 to-green-700 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
      >
        <Menu className="w-6 h-6" />
      </button>

      <SideMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onAdminClick={onAdminClick}
      />

      {renderSection()}

      <BottomNav currentSection={currentSection} setCurrentSection={setCurrentSection} />
    </div>
  );
};

export default MainLayout;
