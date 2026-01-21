import { useState } from 'react';
import { X, LayoutDashboard, Package, Users, ShoppingCart, MessageSquare, BarChart3, Settings, Info, FileText } from 'lucide-react';
import DashboardHome from './admin/DashboardHome';
import ProductsManagement from './admin/ProductsManagement';
import CustomersManagement from './admin/CustomersManagement';
import OrdersManagement from './admin/OrdersManagement';
import MessagesManagement from './admin/MessagesManagement';
import StatisticsView from './admin/StatisticsView';
import SettingsManagement from './admin/SettingsManagement';
import AboutManagement from './admin/AboutManagement';
import BlogManagement from './admin/BlogManagement';

interface AdminDashboardProps {
  onExit: () => void;
}

const AdminDashboard = ({ onExit }: AdminDashboardProps) => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
    { id: 'products', label: 'المنتجات', icon: Package },
    { id: 'customers', label: 'العملاء', icon: Users },
    { id: 'orders', label: 'الطلبات', icon: ShoppingCart },
    { id: 'messages', label: 'الرسائل', icon: MessageSquare },
    { id: 'statistics', label: 'الإحصائيات', icon: BarChart3 },
    { id: 'about', label: 'عن الشركة', icon: Info },
    { id: 'blog', label: 'المدونة', icon: FileText },
    { id: 'settings', label: 'الإعدادات', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardHome />;
      case 'products':
        return <ProductsManagement />;
      case 'customers':
        return <CustomersManagement />;
      case 'orders':
        return <OrdersManagement />;
      case 'messages':
        return <MessagesManagement />;
      case 'statistics':
        return <StatisticsView />;
      case 'about':
        return <AboutManagement />;
      case 'blog':
        return <BlogManagement />;
      case 'settings':
        return <SettingsManagement />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100" dir="rtl">
      <header className="bg-gradient-to-r from-green-600 via-green-500 to-orange-500 text-white p-4 shadow-lg flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg overflow-hidden">
            <img
              src="/ألشعار1.jpg"
              alt="Logo"
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement!.innerHTML = '<div class="text-transparent bg-gradient-to-r from-green-400 to-orange-400 bg-clip-text font-bold">GP</div>';
              }}
            />
          </div>
          <div>
            <h1 className="text-xl font-bold">لوحة إدارة القوة الخضراء</h1>
            <p className="text-xs opacity-90">نظام إدارة متكامل</p>
          </div>
        </div>
        <button
          onClick={onExit}
          className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-all duration-300"
        >
          <X className="w-6 h-6" />
        </button>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-72 bg-white shadow-lg overflow-y-auto border-l-4 border-green-500">
          <nav className="p-4 space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-green-600 to-orange-500 text-white shadow-lg scale-105'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-semibold">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
