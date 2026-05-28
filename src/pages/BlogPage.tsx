import { useState } from 'react';
import { Calendar, User, Eye, MessageCircle, ThumbsUp, Search } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  views: number;
  comments: number;
  readTime: number;
}

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null);

  const articles: Article[] = [
    {
      id: '1',
      title: 'دليل المبتدئين للاستثمار العقاري',
      excerpt: 'تعلم كيفية البدء في الاستثمار العقاري بخطوات سهلة وآمنة...',
      content: 'محتوى المقالة الكامل هنا مع شرح تفصيلي...',
      author: 'د. محمد علي',
      date: '2026-04-25',
      category: 'استثمار عقاري',
      image: '🏠',
      views: 2345,
      comments: 45,
      readTime: 8,
    },
    {
      id: '2',
      title: '5 استراتيجيات لتقليل المخاطر الاستثمارية',
      excerpt: 'تعرف على أفضل الطرق لحماية استثماراتك والحد من المخاطر...',
      content: 'شرح مفصل للاستراتيجيات المختلفة...',
      author: 'أ. فاطمة محمد',
      date: '2026-04-23',
      category: 'نصائح استثمارية',
      image: '📊',
      views: 1876,
      comments: 32,
      readTime: 6,
    },
    {
      id: '3',
      title: 'اتجاهات السوق في الربع الثاني 2026',
      excerpt: 'تحليل شامل لاتجاهات السوق والفرص المتاحة...',
      content: 'تحليل بيانات وإحصائيات السوق...',
      author: 'د. أحمد سالم',
      date: '2026-04-20',
      category: 'تحليل سوق',
      image: '📈',
      views: 3456,
      comments: 67,
      readTime: 10,
    },
    {
      id: '4',
      title: 'كيفية اختيار المشروع الاستثماري المناسب',
      excerpt: 'معايير هامة لاختيار المشروع الذي يناسب أهدافك...',
      content: 'شرح المعايير والخطوات المهمة...',
      author: 'أ. علي محمود',
      date: '2026-04-18',
      category: 'نصائح استثمارية',
      image: '🎯',
      views: 2123,
      comments: 38,
      readTime: 7,
    },
    {
      id: '5',
      title: 'قصة نجاح: من صفر إلى مليون دولار',
      excerpt: 'رحلة إحدى رائدات الأعمال نحو النجاح الاستثماري...',
      content: 'قصة ملهمة عن رحلة استثمارية...',
      author: 'هناء خضر',
      date: '2026-04-15',
      category: 'قصص نجاح',
      image: '🚀',
      views: 4567,
      comments: 89,
      readTime: 12,
    },
    {
      id: '6',
      title: 'التكنولوجيا والاستثمار: دليل شامل',
      excerpt: 'كيف تؤثر التكنولوجيا على فرص الاستثمار الحديثة...',
      content: 'شرح تفصيلي للتكنولوجيا في مجال الاستثمار...',
      author: 'د. محمد سالم',
      date: '2026-04-12',
      category: 'تكنولوجيا',
      image: '💻',
      views: 1234,
      comments: 21,
      readTime: 9,
    },
  ];

  const categories = ['الكل', 'استثمار عقاري', 'نصائح استثمارية', 'تحليل سوق', 'قصص نجاح', 'تكنولوجيا'];

  const filtered = articles
    .filter(a => selectedCategory === 'الكل' || a.category === selectedCategory)
    .filter(a => a.title.includes(searchTerm) || a.excerpt.includes(searchTerm));

  const displayedArticle = selectedArticle ? articles.find(a => a.id === selectedArticle) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">📚 مدونة الاستثمار</h1>
          <p className="text-gray-400">مقالات وتحليلات قيمة لمساعدتك في رحلتك الاستثمارية</p>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="ابحث عن مقالات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg transition ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Articles List */}
          <div className="lg:col-span-2">
            {filtered.length === 0 ? (
              <Card className="bg-slate-800 border-slate-700 p-8 text-center">
                <p className="text-gray-400">لا توجد مقالات تطابق البحث</p>
              </Card>
            ) : (
              <div className="space-y-6">
                {filtered.map((article) => (
                  <Card
                    key={article.id}
                    className="bg-slate-800 border-slate-700 overflow-hidden cursor-pointer hover:border-blue-500 transition"
                    onClick={() => setSelectedArticle(article.id)}
                  >
                    <div className="p-6">
                      <div className="flex gap-4 mb-4">
                        <div className="text-5xl">{article.image}</div>
                        <div className="flex-1">
                          <div className="mb-2">
                            <span className="text-xs bg-blue-600 text-white px-3 py-1 rounded-full">
                              {article.category}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-white mb-2">{article.title}</h3>
                          <p className="text-gray-400 text-sm mb-3">{article.excerpt}</p>
                          
                          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              {article.author}
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(article.date).toLocaleDateString('ar-SA')}
                            </div>
                            <div>{article.readTime} دقائق قراءة</div>
                          </div>

                          <div className="flex gap-4 mt-3">
                            <button className="flex items-center gap-1 text-gray-400 hover:text-blue-500 transition">
                              <Eye className="w-4 h-4" />
                              {article.views.toLocaleString()}
                            </button>
                            <button className="flex items-center gap-1 text-gray-400 hover:text-blue-500 transition">
                              <MessageCircle className="w-4 h-4" />
                              {article.comments}
                            </button>
                            <button className="flex items-center gap-1 text-gray-400 hover:text-red-500 transition">
                              <ThumbsUp className="w-4 h-4" />
                              أعجبني
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {displayedArticle ? (
              <Card className="bg-gradient-to-br from-blue-600 to-purple-600 border-none p-6 text-white">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="text-blue-200 hover:text-white mb-3 text-sm"
                >
                  ✕ إغلاق
                </button>
                <div className="text-5xl mb-4">{displayedArticle.image}</div>
                <h2 className="text-xl font-bold mb-3">{displayedArticle.title}</h2>
                <p className="text-blue-100 text-sm mb-4">{displayedArticle.content}</p>
                <Button className="w-full bg-white text-blue-600 hover:bg-gray-100">
                  اقرأ المقالة الكاملة
                </Button>
              </Card>
            ) : (
              <Card className="bg-slate-800 border-slate-700 p-6">
                <h3 className="text-lg font-bold text-white mb-4">📌 الأكثر قراءة</h3>
                <div className="space-y-3">
                  {articles.sort((a, b) => b.views - a.views).slice(0, 3).map((article) => (
                    <button
                      key={article.id}
                      onClick={() => setSelectedArticle(article.id)}
                      className="w-full text-right p-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition"
                    >
                      <p className="text-white font-semibold text-sm line-clamp-2">{article.title}</p>
                      <p className="text-gray-400 text-xs mt-1">{article.views.toLocaleString()} مشاهدة</p>
                    </button>
                  ))}
                </div>
              </Card>
            )}

            {/* Newsletter */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-bold text-white mb-3">📧 النشرة البريدية</h3>
              <p className="text-gray-400 text-sm mb-3">احصل على أحدث المقالات مباشرة إلى بريدك</p>
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500 text-sm mb-3 focus:outline-none focus:border-blue-500"
              />
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                الاشتراك
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
