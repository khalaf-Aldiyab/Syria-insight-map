import { useState } from 'react';
import { Gift, Star, Lock, Unlock, Zap } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

interface Tier {
  name: string;
  level: number;
  minPoints: number;
  color: string;
  benefits: string[];
  icon: string;
}

interface Reward {
  id: string;
  name: string;
  points: number;
  description: string;
  icon: string;
  category: string;
}

const LoyaltyPage = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'rewards' | 'history'>('overview');
  const [userPoints] = useState(4250);
  const [userTier] = useState(1);

  const tiers: Tier[] = [
    {
      name: 'برونزي',
      level: 1,
      minPoints: 0,
      color: 'from-amber-600 to-amber-700',
      icon: '🥉',
      benefits: ['عروض خصم 5%', 'إشعارات الفرص الجديدة', 'دعم أولوي'],
    },
    {
      name: 'فضي',
      level: 2,
      minPoints: 2000,
      color: 'from-slate-400 to-slate-500',
      icon: '🥈',
      benefits: ['عروض خصم 10%', 'وصول مبكر للفرص', 'استشارات مجانية', 'فعاليات خاصة'],
    },
    {
      name: 'ذهبي',
      level: 3,
      minPoints: 5000,
      color: 'from-yellow-500 to-yellow-600',
      icon: '🥇',
      benefits: ['عروض خصم 15%', 'مدير حساب شخصي', 'دعم 24/7', 'مكافآت إضافية'],
    },
    {
      name: 'الماس',
      level: 4,
      minPoints: 10000,
      color: 'from-cyan-400 to-blue-500',
      icon: '💎',
      benefits: ['خصم 20%', 'فرص حصرية', 'مستشار استثماري', 'جولات مجانية'],
    },
  ];

  const rewards: Reward[] = [
    {
      id: '1',
      name: 'خصم 10% على رسوم الاستثمار',
      points: 500,
      description: 'استخدم هذا الكود للحصول على خصم 10% على رسوم الاستثمار',
      icon: '💰',
      category: 'خصومات',
    },
    {
      id: '2',
      name: 'استشارة مجانية مع خبير',
      points: 1000,
      description: 'احجز استشارة مجانية مع أحد خبرائنا',
      icon: '👨‍💼',
      category: 'خدمات',
    },
    {
      id: '3',
      name: 'رصيد 100 دولار',
      points: 2000,
      description: 'أضف 100 دولار إلى رصيدك في المنصة',
      icon: '💵',
      category: 'رصيد',
    },
    {
      id: '4',
      name: 'دورة تدريبية مجانية',
      points: 1500,
      description: 'احصل على دورة تدريبية كاملة مجانية',
      icon: '📚',
      category: 'تدريب',
    },
    {
      id: '5',
      name: 'تقرير استثماري شامل',
      points: 800,
      description: 'احصل على تقرير استثماري مخصص',
      icon: '📊',
      category: 'تقارير',
    },
    {
      id: '6',
      name: 'رصيد 250 دولار',
      points: 5000,
      description: 'أضف 250 دولار إلى رصيدك',
      icon: '💴',
      category: 'رصيد',
    },
  ];

  const currentTier = tiers[userTier - 1];
  const nextTier = userTier < tiers.length ? tiers[userTier] : null;
  const pointsToNextTier = nextTier ? nextTier.minPoints - userPoints : 0;

  const canRedeemRewards = (points: number) => userPoints >= points;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🎁 برنامج الولاء والمكافآت</h1>
          <p className="text-gray-400">احصل على نقاط على كل عملية واستبدلها بمكافآت قيمة</p>
        </div>

        {/* Current Status */}
        <Card className={`bg-gradient-to-r ${currentTier.color} border-none p-8 mb-8 text-white`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-7xl mb-4">{currentTier.icon}</div>
              <h2 className="text-2xl font-bold">{currentTier.name}</h2>
              <p className="text-white/80 text-sm mt-2">المستوى الحالي</p>
            </div>
            <div>
              <p className="text-white/80 mb-2">نقاطك الحالية</p>
              <p className="text-5xl font-bold mb-4">{userPoints.toLocaleString()}</p>
              <div className="bg-white/20 rounded-full h-2 w-full overflow-hidden">
                <div
                  className="bg-white h-full transition-all"
                  style={{
                    width: `${Math.min((userPoints / (nextTier?.minPoints || 10000)) * 100, 100)}%`,
                  }}
                />
              </div>
            </div>
            {nextTier && (
              <div>
                <p className="text-white/80 mb-2">نقاط للمستوى التالي</p>
                <p className="text-4xl font-bold mb-2">{pointsToNextTier}</p>
                <p className="text-white/80 text-sm">للوصول لـ {nextTier.name}</p>
              </div>
            )}
          </div>
        </Card>

        {/* Tiers Overview */}
        <h2 className="text-2xl font-bold text-white mb-6">مستويات العضوية</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {tiers.map((tier) => (
            <Card
              key={tier.level}
              className={`border-2 p-6 transition ${
                userTier >= tier.level
                  ? `bg-gradient-to-br ${tier.color} text-white border-white/30`
                  : 'bg-slate-800 border-slate-700 text-gray-400'
              }`}
            >
              <div className="text-4xl mb-2">{tier.icon}</div>
              <h3 className="text-lg font-bold mb-1">{tier.name}</h3>
              <p className={`text-sm mb-4 ${userTier >= tier.level ? 'text-white/80' : 'text-gray-500'}`}>
                من {tier.minPoints.toLocaleString()} نقطة
              </p>
              <ul className="space-y-1 text-sm">
                {tier.benefits.slice(0, 3).map((benefit, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className={userTier >= tier.level ? '✓' : '○'}>
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
              {userTier >= tier.level && (
                <div className={`mt-4 pt-4 border-t ${userTier >= tier.level ? 'border-white/30' : 'border-slate-700'}`}>
                  <span className="text-xs font-semibold">✓ تم الوصول</span>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-700">
          {[
            { id: 'overview' as const, label: 'نظرة عامة' },
            { id: 'rewards' as const, label: 'المكافآت' },
            { id: 'history' as const, label: 'السجل' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 border-b-2 transition ${
                activeTab === tab.id
                  ? 'border-blue-500 text-white'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                كيفية الحصول على النقاط
              </h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>• إيداع رصيد: 1 نقطة لكل دولار</li>
                <li>• استثمار: 2 نقطة لكل دولار</li>
                <li>• تحويل أصدقاء: 500 نقطة</li>
                <li>• كتابة مراجعة: 100 نقطة</li>
                <li>• المشاركة في المنتدى: 50 نقطة</li>
              </ul>
            </Card>

            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Star className="w-5 h-5 text-blue-500" />
                المميزات الخاصة
              </h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>✓ نقاط لا تنتهي صلاحيتها</li>
                <li>✓ نقاط مضاعفة في المناسبات</li>
                <li>✓ عروض خصم شهرية</li>
                <li>✓ وصول لأنشطة خاصة</li>
                <li>✓ مكافآت إضافية للمستويات العليا</li>
              </ul>
            </Card>

            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Gift className="w-5 h-5 text-pink-500" />
                أخر المكافآت
              </h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>• رصيد 100 دولار - 2000 نقطة</li>
                <li>• دورة تدريبية - 1500 نقطة</li>
                <li>• خصم 15% - 1000 نقطة</li>
                <li>• استشارة مجانية - 1000 نقطة</li>
                <li>• تقرير شامل - 800 نقطة</li>
              </ul>
            </Card>
          </div>
        )}

        {/* Rewards Tab */}
        {activeTab === 'rewards' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rewards.map((reward) => (
              <Card key={reward.id} className="bg-slate-800 border-slate-700 p-6">
                <div className="text-5xl mb-4">{reward.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{reward.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{reward.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs bg-blue-600 text-white px-3 py-1 rounded-full">
                    {reward.category}
                  </span>
                  <span className="text-xl font-bold text-yellow-500">{reward.points} ⭐</span>
                </div>

                <Button
                  disabled={!canRedeemRewards(reward.points)}
                  className={`w-full ${
                    canRedeemRewards(reward.points)
                      ? 'bg-green-600 hover:bg-green-700'
                      : 'bg-gray-600 cursor-not-allowed'
                  }`}
                >
                  {canRedeemRewards(reward.points) ? (
                    <>
                      <Unlock className="w-4 h-4" />
                      استبدال الآن
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      نقاط غير كافية
                    </>
                  )}
                </Button>
              </Card>
            ))}
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <Card className="bg-slate-800 border-slate-700 p-6">
            <h2 className="text-xl font-bold text-white mb-6">سجل النقاط والمكافآت</h2>
            <div className="space-y-3">
              {[
                { action: '✓ استثمار في مشروع', points: 3500, date: '2026-04-25', type: 'earned' },
                { action: '✓ استبدال مكافأة', points: -1000, date: '2026-04-20', type: 'redeemed' },
                { action: '✓ إيداع رصيد', points: 500, date: '2026-04-15', type: 'earned' },
                { action: '✓ مشاركة في المنتدى', points: 250, date: '2026-04-10', type: 'earned' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                  <div>
                    <p className="text-white font-semibold">{item.action}</p>
                    <p className="text-gray-400 text-sm">
                      {new Date(item.date).toLocaleDateString('ar-SA')}
                    </p>
                  </div>
                  <span className={`text-lg font-bold ${
                    item.type === 'earned' ? 'text-green-400' : 'text-orange-400'
                  }`}>
                    {item.points > 0 ? '+' : ''}{item.points} ⭐
                  </span>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default LoyaltyPage;
