import { useEffect, useState } from 'react';
import { BarChart3, TrendingUp, DollarSign, Package, Users, ShoppingCart } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const StatisticsView = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCustomers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    completedOrders: 0,
    pendingOrders: 0,
    topCategory: '',
  });

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    const [products, customers, orders] = await Promise.all([
      supabase.from('products').select('category', { count: 'exact' }),
      supabase.from('customers').select('*', { count: 'exact', head: true }),
      supabase.from('orders').select('total_amount, status'),
    ]);

    const totalRevenue = orders.data?.reduce((sum, order) => sum + Number(order.total_amount), 0) || 0;
    const completedOrders = orders.data?.filter((o) => o.status === 'completed').length || 0;
    const pendingOrders = orders.data?.filter((o) => o.status === 'new' || o.status === 'processing').length || 0;

    const categoryCounts: Record<string, number> = {};
    products.data?.forEach((p) => {
      categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
    });
    const topCategory = Object.keys(categoryCounts).sort((a, b) => categoryCounts[b] - categoryCounts[a])[0] || '';

    setStats({
      totalProducts: products.count || 0,
      totalCustomers: customers.count || 0,
      totalOrders: orders.data?.length || 0,
      totalRevenue,
      completedOrders,
      pendingOrders,
      topCategory,
    });
  };

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      battery: 'البطاريات',
      solar_panel: 'الألواح الشمسية',
      inverter: 'المحولات',
    };
    return labels[category] || category;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <BarChart3 className="w-10 h-10 text-green-600" />
        <div>
          <h2 className="text-3xl font-bold text-gray-800">الإحصائيات والتقارير</h2>
          <p className="text-gray-600">نظرة تحليلية شاملة على الأداء</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <Package className="w-12 h-12 opacity-80" />
            <TrendingUp className="w-8 h-8" />
          </div>
          <div className="text-4xl font-bold mb-2">{stats.totalProducts}</div>
          <div className="text-sm opacity-90">إجمالي المنتجات</div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-12 h-12 opacity-80" />
            <TrendingUp className="w-8 h-8" />
          </div>
          <div className="text-4xl font-bold mb-2">{stats.totalCustomers}</div>
          <div className="text-sm opacity-90">إجمالي العملاء</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <ShoppingCart className="w-12 h-12 opacity-80" />
            <TrendingUp className="w-8 h-8" />
          </div>
          <div className="text-4xl font-bold mb-2">{stats.totalOrders}</div>
          <div className="text-sm opacity-90">إجمالي الطلبات</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-br from-yellow-500 to-orange-500 w-12 h-12 rounded-xl flex items-center justify-center">
              <DollarSign className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">الإيرادات الإجمالية</h3>
              <p className="text-sm text-gray-600">من جميع الطلبات</p>
            </div>
          </div>
          <div className="text-5xl font-bold text-gradient bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
            {stats.totalRevenue.toFixed(2)} ريال
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">حالة الطلبات</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">الطلبات المكتملة</span>
              </div>
              <span className="text-2xl font-bold text-green-600">{stats.completedOrders}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-700">الطلبات قيد المعالجة</span>
              </div>
              <span className="text-2xl font-bold text-yellow-600">{stats.pendingOrders}</span>
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <span className="text-gray-700 font-semibold">الإجمالي</span>
              <span className="text-2xl font-bold text-gray-800">{stats.totalOrders}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-8 text-white shadow-xl">
        <h3 className="text-2xl font-bold mb-4">الفئة الأكثر مبيعاً</h3>
        <div className="text-4xl font-bold mb-2">
          {stats.topCategory ? getCategoryLabel(stats.topCategory) : 'لا توجد بيانات'}
        </div>
        <p className="text-sm opacity-90">الفئة التي تحتوي على أكبر عدد من المنتجات</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">
            {stats.totalOrders > 0 ? ((stats.completedOrders / stats.totalOrders) * 100).toFixed(1) : 0}%
          </div>
          <div className="text-sm text-gray-600">معدل إتمام الطلبات</div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            {stats.totalOrders > 0 ? (stats.totalRevenue / stats.totalOrders).toFixed(2) : 0}
          </div>
          <div className="text-sm text-gray-600">متوسط قيمة الطلب (ريال)</div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">
            {stats.totalCustomers > 0 ? (stats.totalOrders / stats.totalCustomers).toFixed(2) : 0}
          </div>
          <div className="text-sm text-gray-600">متوسط الطلبات لكل عميل</div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsView;
