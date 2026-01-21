import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import { useState } from 'react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20">
      <div className="bg-gradient-to-r from-green-600 to-blue-600 p-6 text-white">
        <div className="flex items-center gap-3">
          <Phone className="w-12 h-12" />
          <div>
            <h1 className="text-2xl font-bold">اتصل بنا</h1>
            <p className="text-sm opacity-90">نحن هنا لمساعدتك</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-1 gap-4">
          <a
            href="tel:+966500000000"
            className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-4 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-4"
          >
            <div className="bg-white/20 p-3 rounded-full">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm opacity-90">اتصل بنا</div>
              <div className="text-lg font-bold">+966 50 000 0000</div>
            </div>
          </a>

          <a
            href="mailto:info@greenpower.sa"
            className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-4 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-4"
          >
            <div className="bg-white/20 p-3 rounded-full">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm opacity-90">البريد الإلكتروني</div>
              <div className="text-lg font-bold">info@greenpower.sa</div>
            </div>
          </a>

          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-4 text-white shadow-lg flex items-center gap-4">
            <div className="bg-white/20 p-3 rounded-full">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm opacity-90">الموقع</div>
              <div className="text-lg font-bold">الرياض، المملكة العربية السعودية</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <MessageCircle className="w-6 h-6 text-green-600" />
            <h2 className="text-xl font-bold text-gray-800">أرسل رسالة</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">الاسم</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors"
                placeholder="أدخل اسمك"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors"
                placeholder="email@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">رقم الهاتف</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors"
                placeholder="+966 50 000 0000"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">الرسالة</label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors resize-none"
                placeholder="اكتب رسالتك هنا..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              إرسال الرسالة
            </button>
          </form>
        </div>

        <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-3">ساعات العمل</h3>
          <div className="space-y-2 text-gray-700">
            <div className="flex justify-between">
              <span>السبت - الخميس</span>
              <span className="font-semibold">8:00 ص - 6:00 م</span>
            </div>
            <div className="flex justify-between">
              <span>الجمعة</span>
              <span className="font-semibold">مغلق</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
