import { useState } from 'react';
import { Settings, Save, Bell, Lock, Globe, User } from 'lucide-react';

const SettingsManagement = () => {
  const [settings, setSettings] = useState({
    companyName: 'القوة الخضراء للطاقة المتجددة',
    email: 'info@greenpower.sa',
    phone: '+966 50 000 0000',
    address: 'الرياض، المملكة العربية السعودية',
    notifications: true,
    emailNotifications: true,
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Settings className="w-8 h-8 text-green-600" />
        <div>
          <h2 className="text-3xl font-bold text-gray-800">الإعدادات</h2>
          <p className="text-gray-600">إدارة إعدادات النظام والشركة</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Globe className="w-6 h-6 text-green-600" />
            معلومات الشركة
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">اسم الشركة</label>
              <input
                type="text"
                value={settings.companyName}
                onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">رقم الهاتف</label>
              <input
                type="tel"
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">العنوان</label>
              <textarea
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none resize-none"
                rows={3}
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Bell className="w-6 h-6 text-orange-500" />
            الإشعارات
          </h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <label className="font-semibold text-gray-700">تفعيل الإشعارات</label>
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })}
                className="w-5 h-5 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <label className="font-semibold text-gray-700">إشعارات البريد الإلكتروني</label>
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })}
                className="w-5 h-5 cursor-pointer"
              />
            </div>

            <div className="bg-gradient-to-r from-green-100 to-orange-100 rounded-lg p-4">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">ملاحظة:</span> ستتلقى إشعارات حول الطلبات الجديدة والرسائل والأنشطة المهمة
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Lock className="w-6 h-6 text-red-500" />
          الأمان
        </h3>

        <div className="space-y-3">
          <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105">
            تغيير كلمة المرور
          </button>
          <button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105">
            تفعيل المصادقة الثنائية
          </button>
        </div>
      </div>

      {saved && (
        <div className="bg-green-100 border-2 border-green-500 rounded-xl p-4 text-green-800 font-semibold text-center animate-bounce">
          تم حفظ الإعدادات بنجاح!
        </div>
      )}

      <button
        onClick={handleSave}
        className="w-full bg-gradient-to-r from-green-600 to-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
      >
        <Save className="w-6 h-6" />
        حفظ التغييرات
      </button>
    </div>
  );
};

export default SettingsManagement;
