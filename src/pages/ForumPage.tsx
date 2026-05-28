import { useState } from 'react';
import { ThumbsUp, User, Calendar, Reply, Send } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

interface Discussion {
  id: string;
  title: string;
  author: string;
  date: string;
  replies: number;
  views: number;
  category: string;
  content: string;
  isPinned: boolean;
  solved: boolean;
}

interface Comment {
  id: string;
  author: string;
  date: string;
  content: string;
  likes: number;
  replies: number;
}

const ForumPage = () => {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [newReply, setNewReply] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const discussions: Discussion[] = [
    {
      id: '1',
      title: 'ما هي أفضل فرصة استثمارية للمبتدئين في 2026؟',
      author: 'محمد علي',
      date: '2026-04-24',
      replies: 23,
      views: 456,
      category: 'استثمارات',
      content: 'أنا مستثمر جديد وأريد البدء برأس مال صغير. ما هي التوصيات؟',
      isPinned: true,
      solved: false,
    },
    {
      id: '2',
      title: 'تجربتي مع مشروع زراعي في حماة',
      author: 'فاطمة خضر',
      date: '2026-04-23',
      replies: 17,
      views: 234,
      category: 'الزراعة',
      content: 'بدأت مشروعاً زراعياً قبل سنة وأريد مشاركة تجربتي مع المجتمع',
      isPinned: false,
      solved: true,
    },
    {
      id: '3',
      title: 'كيف أتحقق من جودة الاستثمار قبل الدخول؟',
      author: 'أحمد محمود',
      date: '2026-04-22',
      replies: 34,
      views: 678,
      category: 'استشارات',
      content: 'أريد معرفة المعايير والخطوات المهمة للتحقق من جودة المشروع',
      isPinned: true,
      solved: true,
    },
    {
      id: '4',
      title: 'قرارات حكومية جديدة تؤثر على الاستثمارات',
      author: 'وزارة الاقتصاد',
      date: '2026-04-21',
      replies: 45,
      views: 890,
      category: 'أخبار',
      content: 'النقاش حول القرارات الحكومية الجديدة وتأثيرها على الاستثمارات',
      isPinned: true,
      solved: false,
    },
    {
      id: '5',
      title: 'التحديات التي واجهتها مع مستثمر عربي',
      author: 'علي الحسن',
      date: '2026-04-20',
      replies: 12,
      views: 156,
      category: 'تجارب',
      content: 'أشارك التحديات والدروس المستفادة من تجربتي',
      isPinned: false,
      solved: false,
    },
    {
      id: '6',
      title: 'كيفية توسيع مشروعك عبر عدة محافظات؟',
      author: 'د. هناء',
      date: '2026-04-19',
      replies: 28,
      views: 512,
      category: 'استراتيجية',
      content: 'نصائح عملية لتوسع المشروع وتحقيق النمو المستدام',
      isPinned: false,
      solved: true,
    },
  ];

  const comments: Comment[] = [
    {
      id: '1',
      author: 'سارة أحمد',
      date: '2026-04-24',
      content: 'أنا أوافق معك تماماً. القطاع الزراعي يعطي عوائد جيدة جداً',
      likes: 45,
      replies: 5,
    },
    {
      id: '2',
      author: 'محمود علي',
      date: '2026-04-24',
      content: 'يجب الحذر من المخاطر والتركيز على دراسة السوق بعمق',
      likes: 67,
      replies: 12,
    },
    {
      id: '3',
      author: 'نور خديجة',
      date: '2026-04-23',
      content: 'شكراً على النصائح القيمة، سأبدأ في البحث عن فرص في منطقتي',
      likes: 34,
      replies: 3,
    },
  ];

  const selectedDiscussion = discussions.find(d => d.id === selectedTopic);
  const filtered = discussions.filter(d => 
    d.title.includes(searchTerm) || d.content.includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">💬 المنتدى والنقاشات</h1>
          <p className="text-gray-400">تبادل التجارب والمعرفة مع مستثمرين آخرين وخبراء</p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="ابحث عن نقاشات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Discussions List */}
          <div className="lg:col-span-2">
            {!selectedTopic ? (
              <div className="space-y-4">
                <Button className="w-full bg-green-600 hover:bg-green-700 py-3">
                  ✨ ابدأ نقاشاً جديداً
                </Button>

                <div className="space-y-3">
                  {filtered.map((discussion) => (
                    <Card
                      key={discussion.id}
                      className="bg-slate-800 border-slate-700 overflow-hidden cursor-pointer hover:border-blue-500 transition"
                      onClick={() => setSelectedTopic(discussion.id)}
                    >
                      <div className="p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              {discussion.isPinned && <span className="text-yellow-500">📌</span>}
                              {discussion.solved && <span className="text-green-500">✅</span>}
                              <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">
                                {discussion.category}
                              </span>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">{discussion.title}</h3>
                            <p className="text-gray-400 text-sm mb-3">{discussion.content}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <div className="flex items-center gap-1">
                                <User className="w-4 h-4" />
                                {discussion.author}
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {new Date(discussion.date).toLocaleDateString('ar-SA')}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-blue-400 mb-1">
                              {discussion.replies}
                            </div>
                            <p className="text-xs text-gray-500">ردود</p>
                            <div className="mt-2 text-xs text-gray-500">
                              {discussion.views} عرض
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <button
                  onClick={() => setSelectedTopic(null)}
                  className="text-blue-400 hover:text-blue-300 mb-4"
                >
                  ← العودة إلى قائمة النقاشات
                </button>

                {/* Topic Header */}
                <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-none p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-2">
                        {selectedDiscussion?.title}
                      </h2>
                      <div className="flex items-center gap-4 text-blue-100 text-sm">
                        <span>{selectedDiscussion?.views} عرض</span>
                        <span>{selectedDiscussion?.replies} ردود</span>
                      </div>
                    </div>
                    <div className="text-5xl">{selectedDiscussion?.solved ? '✅' : '💬'}</div>
                  </div>
                </Card>

                {/* Original Post */}
                <Card className="bg-slate-800 border-slate-700 p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                      {selectedDiscussion?.author.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-white">{selectedDiscussion?.author}</h4>
                      <p className="text-xs text-gray-400 mb-3">
                        {new Date(selectedDiscussion?.date || '').toLocaleDateString('ar-SA')}
                      </p>
                      <p className="text-gray-300">{selectedDiscussion?.content}</p>
                    </div>
                  </div>
                </Card>

                {/* Comments */}
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-white">الردود</h3>
                  {comments.map((comment) => (
                    <Card key={comment.id} className="bg-slate-800 border-slate-700 p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold">
                          {comment.author.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">{comment.author}</h4>
                          <p className="text-xs text-gray-400 mb-2">
                            {new Date(comment.date).toLocaleDateString('ar-SA')}
                          </p>
                          <p className="text-gray-300 mb-3">{comment.content}</p>
                          <div className="flex gap-4 text-sm">
                            <button className="flex items-center gap-1 text-gray-400 hover:text-red-500 transition">
                              <ThumbsUp className="w-4 h-4" />
                              {comment.likes}
                            </button>
                            <button className="flex items-center gap-1 text-gray-400 hover:text-blue-500 transition">
                              <Reply className="w-4 h-4" />
                              رد
                            </button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Reply Box */}
                <Card className="bg-slate-800 border-slate-700 p-6">
                  <h3 className="text-lg font-bold text-white mb-4">أضف رداً</h3>
                  <textarea
                    value={newReply}
                    onChange={(e) => setNewReply(e.target.value)}
                    placeholder="شارك رأيك وخبرتك..."
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 mb-3"
                    rows={4}
                  />
                  <Button className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    نشر الرد
                  </Button>
                </Card>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Categories */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">📂 الفئات</h3>
              <div className="space-y-2">
                {['استثمارات', 'الزراعة', 'استشارات', 'أخبار', 'تجارب', 'استراتيجية'].map((cat) => (
                  <button
                    key={cat}
                    className="w-full text-right px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition text-white text-sm"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </Card>

            {/* Hot Topics */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">🔥 النقاشات الساخنة</h3>
              <div className="space-y-3">
                {discussions.slice(0, 3).map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setSelectedTopic(d.id)}
                    className="w-full text-right p-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition"
                  >
                    <p className="text-white font-semibold text-sm">{d.title}</p>
                    <p className="text-gray-400 text-xs mt-1">{d.replies} ردود</p>
                  </button>
                ))}
              </div>
            </Card>

            {/* Top Contributors */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4">👥 أفضل المساهمين</h3>
              <div className="space-y-3">
                {[
                  { name: 'محمد علي', posts: 124 },
                  { name: 'فاطمة خضر', posts: 98 },
                  { name: 'أحمود محمود', posts: 87 },
                ].map((user) => (
                  <div key={user.name} className="flex items-center justify-between">
                    <span className="text-white text-sm">{user.name}</span>
                    <span className="text-blue-400 text-xs">{user.posts} منشور</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForumPage;
