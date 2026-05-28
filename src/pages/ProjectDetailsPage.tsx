import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, MapPin, TrendingUp, Users, DollarSign } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { InvestmentCalculator } from '../components/InvestmentCalculator';
import { RatingSystem } from '../components/RatingSystem';

const ProjectDetailsPage = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const [activeTab, setActiveTab] = useState<'overview' | 'calculator' | 'ratings'>('overview');

  // Sample project data
  const project = {
    id: projectId || '1',
    name: 'مشروع تطوير منطقة زراعية في حماة',
    description: 'مشروع استثماري كبير لتطوير منطقة زراعية بمساحة 5000 هكتار في محافظة حماة',
    sector: 'الزراعة',
    location: 'حماة',
    minInvestment: 100000,
    expectedROI: 18,
    duration: 5,
    riskLevel: 'متوسط',
    investors: 34,
    rating: 4.7,
    totalFunding: 5000000,
    fundedAmount: 3500000,
    status: 'قيد التمويل',
    details: {
      overview: 'مشروع متكامل يهدف إلى تطوير منطقة زراعية بأحدث التقنيات وتوفير فرص عمل للسكان المحليين',
      highlights: [
        'استخدام تقنيات الري الحديثة',
        'محاصيل اقتصادية عالية الجودة',
        'فرص عمل لـ 500 عامل',
        'تصدير للأسواق الدولية',
      ],
      timeline: [
        { month: 'يناير 2026', task: 'تجهيز الأرض والبنية التحتية' },
        { month: 'أبريل 2026', task: 'تركيب أنظمة الري' },
        { month: 'يوليو 2026', task: 'بدء الزراعة' },
        { month: 'يناير 2027', task: 'الحصاد الأول والعوائد' },
      ],
    },
  };

  const fundingProgress = (project.fundedAmount / project.totalFunding) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-2xl">
              🌾
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">{project.name}</h1>
              <p className="text-gray-400 text-sm mt-2">{project.location} • {project.sector}</p>
            </div>
          </div>

          {/* Status */}
          <div className="flex gap-4 flex-wrap">
            <span className="px-4 py-2 bg-green-600 text-white rounded-full text-sm font-semibold">
              {project.status}
            </span>
            <span className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold">
              العائد: {project.expectedROI}% سنوياً
            </span>
            <span className="flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-full text-sm font-semibold">
              <Star className="w-4 h-4 fill-current" />
              {project.rating}
            </span>
          </div>
        </div>

        {/* Funding Progress */}
        <Card className="bg-slate-800 border-slate-700 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <p className="text-gray-400 text-sm mb-2">المبلغ المجمع</p>
              <p className="text-3xl font-bold text-green-400">
                ${(project.fundedAmount / 1000000).toFixed(1)}M
              </p>
            </div>
            <div>
              <p className="text-gray-400 text-sm mb-2">الهدف</p>
              <p className="text-3xl font-bold text-blue-400">
                ${(project.totalFunding / 1000000).toFixed(1)}M
              </p>
            </div>
            <div>
              <p className="text-gray-400 text-sm mb-2">عدد المستثمرين</p>
              <p className="text-3xl font-bold text-purple-400">{project.investors}</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">نسبة التمويل</span>
              <span className="text-white font-semibold">{fundingProgress.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all"
                style={{ width: `${fundingProgress}%` }}
              />
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-700">
          {[
            { id: 'overview' as const, label: 'نظرة عامة' },
            { id: 'calculator' as const, label: 'حاسبة الاستثمار' },
            { id: 'ratings' as const, label: 'التقييمات' },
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

        {/* Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-slate-800 border-slate-700 p-6">
                <h2 className="text-2xl font-bold text-white mb-4">وصف المشروع</h2>
                <p className="text-gray-300 mb-6">{project.details.overview}</p>

                <h3 className="text-xl font-bold text-white mb-3">النقاط الرئيسية</h3>
                <ul className="space-y-2">
                  {project.details.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-300">
                      <span className="w-2 h-2 bg-green-500 rounded-full" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="bg-slate-800 border-slate-700 p-6">
                <h2 className="text-2xl font-bold text-white mb-4">جدول التطبيق</h2>
                <div className="space-y-4">
                  {project.details.timeline.map((item, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="w-32 text-blue-400 font-semibold text-sm">{item.month}</div>
                      <div className="flex-1 text-gray-300 text-sm">{item.task}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="bg-gradient-to-br from-blue-600 to-purple-600 border-none p-6 text-white">
                <h3 className="text-lg font-bold mb-6">معلومات المشروع</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5" />
                    <div>
                      <p className="text-sm text-blue-200">الحد الأدنى للاستثمار</p>
                      <p className="font-bold">${(project.minInvestment / 1000).toFixed(0)}K</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5" />
                    <div>
                      <p className="text-sm text-blue-200">العائد السنوي</p>
                      <p className="font-bold">{project.expectedROI}%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5" />
                    <div>
                      <p className="text-sm text-blue-200">المدة</p>
                      <p className="font-bold">{project.duration} سنوات</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5" />
                    <div>
                      <p className="text-sm text-blue-200">مستوى المخاطر</p>
                      <p className="font-bold">{project.riskLevel}</p>
                    </div>
                  </div>
                </div>

                <Button className="w-full mt-6 bg-white text-blue-600 hover:bg-gray-100 font-bold">
                  استثمر الآن
                </Button>
              </Card>

              <Card className="bg-slate-800 border-slate-700 p-6">
                <h3 className="text-lg font-bold text-white mb-4">المستثمرون</h3>
                <div className="flex -space-x-3 mb-4">
                  {Array(5).fill(0).map((_, idx) => (
                    <div
                      key={idx}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 border-2 border-slate-800 flex items-center justify-center text-white font-bold text-sm"
                    >
                      {String.fromCharCode(65 + idx)}
                    </div>
                  ))}
                </div>
                <p className="text-gray-400 text-sm">
                  {project.investors} مستثمر يثقون في هذا المشروع
                </p>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'calculator' && (
          <InvestmentCalculator />
        )}

        {activeTab === 'ratings' && (
          <RatingSystem
            projectId={project.id}
            projectName={project.name}
            currentRating={project.rating}
            totalReviews={128}
          />
        )}
      </div>
    </div>
  );
};

export default ProjectDetailsPage;
