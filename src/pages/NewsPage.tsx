import { useState } from 'react';
import { Search, Calendar, User, ThumbsUp, MessageCircle, Share2 } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: 'opportunity' | 'update' | 'analysis' | 'announcement';
  image: string;
  likes: number;
  comments: number;
  readTime: number;
}

const NewsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'opportunity' | 'update' | 'analysis' | 'announcement'>('all');
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null);
  const [liked, setLiked] = useState<Set<string>>(new Set());

  const articles: Article[] = [
    {
      id: '1',
      title: 'فرصة استثمارية جديدة في قطاع الطاقة المتجددة',
      excerpt: 'الحكومة تعلن عن مشروع ضخم لتطوير الطاقة الشمسية في المنطقة الوسطى...',
      content: 'محتوى المقالة الكامل هنا...',
      author: 'أحمد محمد',
      date: '2026-04-25',
      category: 'opportunity',
      image: '⚡',
      likes: 234,
      comments: 45,
      readTime: 5,
    },
    {
      id: '2',
      title: 'تحديث هام: تحسينات جديدة على منصة الاستثمار',
      excerpt: 'أطلقنا نسخة محسّنة من المنصة بمميزات جديدة وواجهة محسّنة...',
      content: 'محتوى المقالة الكاملة هنا...',
      author: 'فاطمة علي',
      date: '2026-04-24',
      category: 'update',
      image: '🔧',
      likes: 156,
      comments: 32,
      readTime: 3,
    },
    {
      id: '3',
      title: 'تحليل: مستقبل الاقتصاد السوري في 2026',
      excerpt: 'تقرير شامل يوضح التوقعات الاقتصادية والفرص المتاحة...',
      content: 'محتوى التحليل الكامل هنا...',
      author: 'د. محمد علي',
      date: '2026-04-23',
      category: 'analysis',
      image: '📊',
      likes: 456,
      comments: 78,
      readTime: 8,
    },
    {
      id: '4',
      title: 'إعلان: الانطلاق الرسمي لمنطقة التجارة الحرة',
      excerpt: 'منطقة استثمارية جديدة تفتح أبوابها للمستثمرين المحليين والأجانب...',
      content: 'محتوى الإعلان الكامل هنا...',
      author: 'وزارة الاقتصاد',
      date: '2026-04-22',
      category: 'announcement',
      image: '🎉',
      likes: 789,
      comments: 123,
      readTime: 4,
    },
    {
      id: '5',
      title: 'فرصة: استثمارات في قطاع الزراعة المكثفة',
      excerpt: 'برامج جديدة لدعم المشاريع الزراعية المستدامة والحديثة...',
      content: 'محتوى الفرصة الكاملة هنا...',
      author: 'وزارة الزراعة',
      date: '2026-04-21',
      category: 'opportunity',
      image: '🌾',
      likes: 345,
      comments: 67,
      readTime: 6,
    },
    {
      id: '6',
      title: 'تقرير: نمو القطاع السياحي بـ 25%',
      excerpt: 'إحصائيات إيجابية تظهر الانتعاش في المجالات السياحية والفندقية...',
      content: 'محتوى التقرير الكامل هنا...',
      author: 'د. هناء خضر',
      date: '2026-04-20',
      category: 'analysis',
      image: '✈️',
      likes: 567,
      comments: 94,
      readTime: 7,
    },
  ];

  const filtered = articles
    .filter(a => selectedCategory === 'all' || a.category === selectedCategory)
    .filter(a => a.title.includes(searchTerm) || a.excerpt.includes(searchTerm));

  const displayedArticle = selectedArticle ? articles.find(a => a.id === selectedArticle) : null;

  const toggleLike = (id: string) => {
    const newLiked = new Set(liked);
    if (newLiked.has(id)) {
      newLiked.delete(id);
    } else {
      newLiked.add(id);
    }
    setLiked(newLiked);
  };

  const categoryLabels = {
    all: 'الكل',
    opportunity: 'الفرص',
    update: 'التحديثات',
    analysis: 'التحليلات',
    announcement: 'الإعلانات',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-100 to-slate-200  py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl laptop:text-5xl font-bold text-gradient">📰 الأخبار والتحديثات</h1>
          <p className="text-gray-400">آخر المستجدات والفرص الاستثمارية والتحليلات الاقتصادية</p>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-3 text-gray-800" />
          <input
            type="text"
            placeholder="ابحث عن المقالات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(Object.entries(categoryLabels) as [typeof selectedCategory, string][]).map(([cat, label]) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg transition ${
                selectedCategory === cat
                  ? 'bg-olive-900 text-white'
                  : 'bg-olive-700 text-gray-300 hover:bg-olive-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Articles List */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {filtered.map((article) => (
                <Card
                  key={article.id}
                  className="bg-white border-slate-700 overflow-hidden cursor-pointer hover:border-olive-500 transition"
                  onClick={() => setSelectedArticle(article.id)}
                >
                  <div className="p-6">
                    <div className="flex gap-4">
                      <div className="text-4xl">{article.image}</div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-olive-800">{article.title}</h3>
                        <p className="text-olive-400 text-sm mb-3">{article.excerpt}</p>
                        
                        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 mb-3">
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

                        <div className="flex gap-4">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleLike(article.id);
                            }}
                            className={`flex items-center gap-1 text-sm transition ${
                              liked.has(article.id)
                                ? 'text-red-500'
                                : 'text-gray-400 hover:text-red-500'
                            }`}
                          >
                            <ThumbsUp className="w-4 h-4" />
                            {article.likes + (liked.has(article.id) ? 1 : 0)}
                          </button>
                          <button className="flex items-center gap-1 text-sm text-gray-400 hover:text-blue-500 transition">
                            <MessageCircle className="w-4 h-4" />
                            {article.comments}
                          </button>
                          <button className="flex items-center gap-1 text-sm text-gray-400 hover:text-green-500 transition">
                            <Share2 className="w-4 h-4" />
                            شارك
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Featured Article */}
            {displayedArticle ? (
              <Card className="bg-gradient-to-br from-blue-600 to-purple-600 border-none p-6">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="text-blue-200 hover:text-white mb-3"
                >
                  ✕ إغلاق
                </button>
                <div className="text-5xl mb-4">{displayedArticle.image}</div>
                <h2 className="text-xl font-bold text-white mb-3">{displayedArticle.title}</h2>
                <p className="text-blue-100 text-sm mb-4">{displayedArticle.content}</p>
                <Button className="w-full bg-white text-blue-600 hover:bg-gray-100">
                  اقرأ المزيد
                </Button>
              </Card>
            ) : (
              <Card className="bg-white border-olive-200 p-6">
                <h3 className="text-lg font-bold text-olive-800 mb-3">📌 الأكثر شهرة</h3>
                <div className="space-y-3">
                  {articles.slice(0, 3).map(article => (
                    <button
                      key={article.id}
                      onClick={() => setSelectedArticle(article.id)}
                      className="w-full text-right p-3 bg-olive-400 hover:bg-olive-300 rounded-lg transition"
                    >
                      <p className="text-white font-semibold text-sm">{article.title}</p>
                      <p className="text-gray-900 text-xs mt-1">{article.likes} إعجاب</p>
                    </button>
                  ))}
                </div>
              </Card>
            )}

            {/* Newsletter */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-bold text-white mb-3">📬 اشترك في النشرة</h3>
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

export default NewsPage;
