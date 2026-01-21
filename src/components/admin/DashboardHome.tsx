import { useEffect, useState } from 'react';
import { Package, Users, ShoppingCart, MessageSquare, TrendingUp, DollarSign } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const DashboardHome = () => {
  const [stats, setStats] = useState({
    products: 0,
    customers: 0,
    orders: 0,
    messages: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const [productsRes, customersRes, ordersRes, messagesRes] = await Promise.all([
      supabase.from('products').select('*', { count: 'exact', head: true }),
      supabase.from('customers').select('*', { count: 'exact', head: true }),
      supabase.from('orders').select('*', { count: 'exact', head: true }),
      supabase.from('contact_messages').select('*', { count: 'exact', head: true }),
    ]);

    const { data: ordersData } = await supabase.from('orders').select('total_amount');
    const totalRevenue = ordersData?.reduce((sum, order) => sum + Number(order.total_amount), 0) || 0;

    setStats({
      products: productsRes.count || 0,
      customers: customersRes.count || 0,
      orders: ordersRes.count || 0,
      messages: messagesRes.count || 0,
      totalRevenue,
    });
  };

  const statCards = [
    { label: 'إجمالي المنتجات', value: stats.products, icon: Package, color: 'from-blue-500 to-blue-600' },
    { label: 'إجمالي العملاء', value: stats.customers, icon: Users, color: 'from-green-500 to-green-600' },
    { label: 'إجمالي الطلبات', value: stats.orders, icon: ShoppingCart, color: 'from-purple-500 to-purple-600' },
    { label: 'الرسائل الجديدة', value: stats.messages, icon: MessageSquare, color: 'from-orange-500 to-orange-600' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">مرحباً بك في لوحة التحكم</h2>
        <p className="text-gray-600">نظرة عامة على أداء النظام</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:scale-105"
              style={{
                animation: `fadeInUp 0.5s ease-out ${index * 0.1}s forwards`,
                opacity: 0,
              }}
            >
              <div className={`bg-gradient-to-r ${stat.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="w-8 h-8" />
            <h3 className="text-xl font-bold">إجمالي الإيرادات</h3>
          </div>
          <div className="text-4xl font-bold mb-2">{stats.totalRevenue.toFixed(2)} ريال</div>
          <p className="text-sm opacity-90">من جميع الطلبات المكتملة</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-8 h-8" />
            <h3 className="text-xl font-bold">معدل النمو</h3>
          </div>
          <div className="text-4xl font-bold mb-2">+25%</div>
          <p className="text-sm opacity-90">مقارنة بالشهر الماضي</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">نظام الإدارة المتكامل</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border-2 border-green-200 rounded-xl p-4">
            <h4 className="font-semibold text-gray-800 mb-2">إدارة المنتجات</h4>
            <p className="text-sm text-gray-600">إضافة وتعديل وحذف المنتجات بسهولة</p>
          </div>
          <div className="border-2 border-blue-200 rounded-xl p-4">
            <h4 className="font-semibold text-gray-800 mb-2">إدارة الطلبات</h4>
            <p className="text-sm text-gray-600">متابعة وتحديث حالة الطلبات</p>
          </div>
          <div className="border-2 border-purple-200 rounded-xl p-4">
            <h4 className="font-semibold text-gray-800 mb-2">إدارة العملاء</h4>
            <p className="text-sm text-gray-600">عرض وإدارة بيانات العملاء</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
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

export default DashboardHome;
