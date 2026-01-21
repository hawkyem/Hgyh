import { useState } from 'react';
import { FileText, Plus, Edit, Trash2, Search } from 'lucide-react';

const BlogManagement = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: 'فوائد الطاقة الشمسية في المنازل',
      excerpt: 'تعرف على أهم فوائد استخدام الألواح الشمسية...',
      date: '2024-01-15',
      author: 'أحمد محمد',
      views: 1200,
    },
    {
      id: 2,
      title: 'كيفية اختيار البطارية المناسبة',
      excerpt: 'دليل شامل لاختيار البطارية التي تناسب احتياجاتك...',
      date: '2024-01-10',
      author: 'فاطمة علي',
      views: 856,
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FileText className="w-8 h-8 text-green-600" />
          <div>
            <h2 className="text-3xl font-bold text-gray-800">إدارة المدونة</h2>
            <p className="text-gray-600">إنشاء وتحرير المقالات</p>
          </div>
        </div>
        <button className="bg-gradient-to-r from-green-600 to-orange-500 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <Plus className="w-5 h-5" />
          مقالة جديدة
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-4">
        <div className="relative">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="البحث عن مقالة..."
            className="w-full pr-12 pl-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <div key={post.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{post.title}</h3>
                <p className="text-gray-600 mb-3">{post.excerpt}</p>

                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>الكاتب: {post.author}</span>
                  <span>{new Date(post.date).toLocaleDateString('ar-SA')}</span>
                  <span>المشاهدات: {post.views}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 bg-blue-100 text-blue-700 py-2 rounded-lg hover:bg-blue-200 transition-colors flex items-center justify-center gap-2">
                <Edit className="w-4 h-4" />
                تحرير
              </button>
              <button className="flex-1 bg-red-100 text-red-700 py-2 rounded-lg hover:bg-red-200 transition-colors flex items-center justify-center gap-2">
                <Trash2 className="w-4 h-4" />
                حذف
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogManagement;
