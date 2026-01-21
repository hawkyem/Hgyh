import { useState } from 'react';
import { Info, Save, Edit2 } from 'lucide-react';

const AboutManagement = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState({
    intro: 'شركة القوة الخضراء هي الرائدة في مجال حلول الطاقة المتجددة والشمسية في المنطقة.',
    mission: 'توفير حلول طاقة نظيفة وموثوقة للعملاء بأفضل الأسعار والجودة العالية.',
    vision: 'بناء مستقبل مستدام من خلال تعزيز استخدام الطاقة المتجددة.',
    values: 'الجودة، الابتكار، الموثوقية، والالتزام بالبيئة',
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setIsEditing(false);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Info className="w-8 h-8 text-green-600" />
          <div>
            <h2 className="text-3xl font-bold text-gray-800">عن الشركة</h2>
            <p className="text-gray-600">إدارة معلومات الشركة والمحتوى</p>
          </div>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:shadow-lg transition-all duration-300 hover:scale-105"
        >
          <Edit2 className="w-5 h-5" />
          {isEditing ? 'إلغاء' : 'تعديل'}
        </button>
      </div>

      <div className="space-y-6">
        {[
          { title: 'المقدمة', key: 'intro', icon: '📝' },
          { title: 'الرسالة', key: 'mission', icon: '🎯' },
          { title: 'الرؤية', key: 'vision', icon: '👁️' },
          { title: 'القيم', key: 'values', icon: '💎' },
        ].map((section) => (
          <div key={section.key} className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              <span className="mr-2">{section.icon}</span>
              {section.title}
            </h3>

            {isEditing ? (
              <textarea
                value={content[section.key as keyof typeof content]}
                onChange={(e) => setContent({ ...content, [section.key]: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none resize-none"
                rows={4}
              />
            ) : (
              <p className="text-gray-700 leading-relaxed">
                {content[section.key as keyof typeof content]}
              </p>
            )}
          </div>
        ))}
      </div>

      {isEditing && (
        <div className="flex gap-3">
          <button
            onClick={handleSave}
            className="flex-1 bg-gradient-to-r from-green-600 to-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
          >
            <Save className="w-6 h-6" />
            حفظ التغييرات
          </button>
        </div>
      )}

      {saved && (
        <div className="bg-green-100 border-2 border-green-500 rounded-xl p-4 text-green-800 font-semibold text-center animate-bounce">
          تم حفظ البيانات بنجاح!
        </div>
      )}

      <div className="bg-gradient-to-r from-green-100 to-orange-100 rounded-2xl p-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">إحصائيات الشركة</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-green-600">500+</div>
            <div className="text-sm text-gray-600">مشروع منجز</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-orange-600">1000+</div>
            <div className="text-sm text-gray-600">عميل راضٍ</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-blue-600">10+</div>
            <div className="text-sm text-gray-600">سنوات خبرة</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-purple-600">50+</div>
            <div className="text-sm text-gray-600">موظف</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutManagement;
