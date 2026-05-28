import { useState } from 'react';
import { Play, Users, MessageCircle, Heart, Share2 } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

interface Stream {
  id: string;
  title: string;
  presenter: string;
  description: string;
  startTime: string;
  viewers: number;
  isLive: boolean;
  thumbnail: string;
  category: string;
}

interface ChatMessage {
  id: string;
  author: string;
  message: string;
  timestamp: string;
  likes: number;
}

const LiveStreamPage = () => {
  const [selectedStream, setSelectedStream] = useState<string | null>('1');
  const [chatMessage, setChatMessage] = useState('');
  const [likes] = useState(0);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      author: 'أحمد محمد',
      message: 'شكراً على المعلومات القيمة!',
      timestamp: '14:32',
      likes: 12,
    },
    {
      id: '2',
      author: 'فاطمة علي',
      message: 'هل سيتم تكرار البث في وقت آخر؟',
      timestamp: '14:31',
      likes: 5,
    },
    {
      id: '3',
      author: 'محمود حسن',
      message: 'معلومات مهمة جداً للمستثمرين الجدد',
      timestamp: '14:30',
      likes: 23,
    },
  ]);

  const streams: Stream[] = [
    {
      id: '1',
      title: 'ندوة: فرص الاستثمار في 2026',
      presenter: 'د. محمد علي - خبير الاقتصاد',
      description: 'نقاش شامل حول فرص الاستثمار المتاحة وتوقعات السوق',
      startTime: '2026-04-27T18:00:00',
      viewers: 1234,
      isLive: true,
      thumbnail: '🎤',
      category: 'ندوات',
    },
    {
      id: '2',
      title: 'دورة: أساسيات الاستثمار العقاري',
      presenter: 'أ. فاطمة محمد - خبيرة عقارات',
      description: 'دورة تدريبية شاملة للمبتدئين في مجال الاستثمار العقاري',
      startTime: '2026-04-28T19:00:00',
      viewers: 0,
      isLive: false,
      thumbnail: '🏠',
      category: 'دورات تدريبية',
    },
    {
      id: '3',
      title: 'جلسة حوار: نجاحات استثمارية',
      presenter: 'مجموعة من رجال الأعمال',
      description: 'حوار حول قصص النجاح في عالم الاستثمار',
      startTime: '2026-04-29T17:00:00',
      viewers: 0,
      isLive: false,
      thumbnail: '💼',
      category: 'جلسات حوار',
    },
    {
      id: '4',
      title: 'ويبينار: التكنولوجيا والاستثمار',
      presenter: 'د. أحمد سالم - خبير التكنولوجيا',
      description: 'استعراض دور التكنولوجيا في تطوير الاستثمارات',
      startTime: '2026-04-30T20:00:00',
      viewers: 0,
      isLive: false,
      thumbnail: '💻',
      category: 'ويبينارات',
    },
  ];

  const currentStream = streams.find((s) => s.id === selectedStream);

  const sendMessage = () => {
    if (chatMessage.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        author: 'أنت',
        message: chatMessage,
        timestamp: new Date().toLocaleTimeString('ar-SA', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        likes: 0,
      };
      setChatMessages([newMessage, ...chatMessages]);
      setChatMessage('');
    }
  };

  return (
    <div className="min-h-screen bbg-gradient-to-br from-white via-slate-100 to-slate-200  py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl laptop:text-5xl font-bold text-gradient mb-2">🎥 البث المباشر والندوات</h1>
          <p className="text-gray-400">ندوات تدريبية وجلسات حوار مع خبراء الاستثمار</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Stream */}
          <div className="lg:col-span-3">
            {currentStream && (
              <>
                {/* Video Player */}
                <div className="relative bg-black rounded-lg overflow-hidden mb-6 aspect-video flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">{currentStream.thumbnail}</div>
                    {currentStream.isLive && (
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <span className="animate-pulse flex items-center">
                          <span className="inline-block w-3 h-3 bg-red-600 rounded-full mr-2"></span>
                          <span className="text-red-600 font-bold">بث مباشر</span>
                        </span>
                      </div>
                    )}
                    <Button className="bg-red-600 hover:bg-red-700 flex items-center gap-2 mx-auto">
                      <Play className="w-4 h-4" />
                      {currentStream.isLive ? 'مشاهدة الآن' : 'مشاهدة التسجيل'}
                    </Button>
                  </div>
                  {currentStream.isLive && (
                    <div className="absolute top-4 left-4 bg-red-600 px-4 py-2 rounded-lg">
                      <div className="flex items-center gap-2 text-white">
                        <Users className="w-4 h-4" />
                        <span className="font-semibold">
                          {currentStream.viewers.toLocaleString()} مشاهد
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Stream Info */}
                <Card className="bg-slate-800 border-slate-700 p-6 mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {currentStream.title}
                  </h2>
                  <p className="text-gray-400 text-sm mb-4">{currentStream.presenter}</p>
                  <p className="text-gray-300 mb-4">{currentStream.description}</p>

                  <div className="flex gap-4">
                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2">
                      <Heart className="w-4 h-4" />
                      إعجاب ({likes})
                    </Button>
                    <Button className="flex-1 bg-purple-600 hover:bg-purple-700 flex items-center justify-center gap-2">
                      <Share2 className="w-4 h-4" />
                      شارك
                    </Button>
                  </div>
                </Card>

                {/* Chat */}
                <Card className="bg-slate-800 border-slate-700 p-6">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    الدردشة المباشرة
                  </h3>

                  <div className="bg-slate-700 rounded-lg p-4 max-h-64 overflow-y-auto mb-4 space-y-3">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold">
                          {msg.author.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-white text-sm">
                              {msg.author}
                            </span>
                            <span className="text-xs text-gray-500">{msg.timestamp}</span>
                          </div>
                          <p className="text-gray-300 text-sm mt-1">{msg.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      placeholder="اكتب رسالتك هنا..."
                      className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                    />
                    <Button
                      onClick={sendMessage}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      إرسال
                    </Button>
                  </div>
                </Card>
              </>
            )}
          </div>

          {/* Streams List */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">البثوث القادمة والسابقة</h3>

            {streams.map((stream) => (
              <Card
                key={stream.id}
                className={`bg-slate-800 border-slate-700 overflow-hidden cursor-pointer transition ${
                  selectedStream === stream.id
                    ? 'border-blue-500 ring-2 ring-blue-500'
                    : 'hover:border-blue-400'
                }`}
                onClick={() => setSelectedStream(stream.id)}
              >
                <div className="p-4">
                  <div className="text-3xl mb-2">{stream.thumbnail}</div>
                  <h4 className="font-semibold text-white text-sm mb-1 line-clamp-2">
                    {stream.title}
                  </h4>
                  <p className="text-xs text-gray-400 mb-2">{stream.presenter}</p>

                  {stream.isLive && (
                    <div className="flex items-center gap-2 text-red-500 text-xs font-bold mb-2">
                      <span className="animate-pulse inline-block w-2 h-2 bg-red-600 rounded-full"></span>
                      بث مباشر
                    </div>
                  )}

                  {stream.isLive && (
                    <p className="text-xs text-gray-400">
                      {stream.viewers.toLocaleString()} مشاهد
                    </p>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveStreamPage;
