import { useState } from 'react';
import { Download, TrendingUp, BarChart3, FileText } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const ReportsPage = () => {
  const [selectedReport, setSelectedReport] = useState<'economic' | 'investment' | 'social'>('economic');

  // Sample data
  const economicData = [
    { month: 'Jan', gdp: 2400, growth: 9.8 },
    { month: 'Feb', gdp: 1398, growth: 10.2 },
    { month: 'Mar', gdp: 9800, growth: 11.5 },
    { month: 'Apr', gdp: 3908, growth: 12.1 },
    { month: 'May', gdp: 4800, growth: 13.4 },
    { month: 'Jun', gdp: 3800, growth: 14.2 },
  ];

  const investmentData = [
    { governorate: 'دمشق', foreign: 8400, local: 2400 },
    { governorate: 'حلب', foreign: 3210, local: 1398 },
    { governorate: 'طرطوس', foreign: 9800, local: 2200 },
    { governorate: 'ريف دمشق', foreign: 3908, local: 2210 },
    { governorate: 'حماة', foreign: 4800, local: 2290 },
    { governorate: 'إدلب', foreign: 3800, local: 2000 },
  ];

  const generatePDF = async () => {
    const canvas = await html2canvas(document.querySelector('#report-content') as HTMLElement);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    pdf.save('syria-report.pdf');
  };

  const downloadExcel = () => {
    // Simple CSV export for now (can use xlsx library for full Excel)
    const csv = [
      ['Month', 'GDP', 'Growth Rate'],
      ...economicData.map(d => [d.month, d.gdp, d.growth])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'economic-report.csv';
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-white-100 to-white-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl laptop:text-5xl font-bold text-gradient"> التقارير والإحصائيات</h1>
          <p className="text-gray-600">تحليل شامل للبيانات الاقتصادية والاستثمارية والاجتماعية</p>
        </div>

        {/* Report Type Selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { id: 'economic' as const, label: 'التقارير الاقتصادية', icon: TrendingUp },
            { id: 'investment' as const, label: 'تقارير الاستثمار', icon: BarChart3 },
            { id: 'social' as const, label: 'التقارير الاجتماعية', icon: FileText },
          ].map((report) => {
            const Icon = report.icon;
            return (
              <button
                key={report.id}
                onClick={() => setSelectedReport(report.id)}
                className={`p-4 rounded-lg transition ${
                  selectedReport === report.id
                    ? 'bg-yellow-950 text-white'
                    : 'bg-orange-900 text-gray-300 hover:bg-yellow-950'
                }`}
              >
                <Icon className="w-6 h-6 mb-2" />
                <div className="font-semibold">{report.label}</div>
              </button>
            );
          })}
        </div>

        {/* Main Report Content */}
        <div id="report-content" className="space-y-6">
          {selectedReport === 'economic' && (
            <>
              <Card className="bg-slate-300 border-slate-700 p-6">
                <h2 className="text-2xl font-bold text-white mb-4">النمو الاقتصادي السنوي</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={economicData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                    <XAxis dataKey="month" stroke="#999" />
                    <YAxis stroke="#999" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                    <Legend />
                    <Line type="monotone" dataKey="gdp" stroke="#3b82f6" strokeWidth={2} name="الناتج المحلي الإجمالي" />
                    <Line type="monotone" dataKey="growth" stroke="#10b981" strokeWidth={2} name="معدل النمو %" />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              <Card className="bg-slate-300 border-slate-700 p-6">
                <h3 className="text-xl font-bold text-black mb-4">النقاط الرئيسية</h3>
                <ul className="space-y-2 text-gray-800">
                  <li>✓ النمو الاقتصادي المتوقع: 12.5% للسنة المالية</li>
                  <li>✓ زيادة الاستثمارات الأجنبية بنسبة 18%</li>
                  <li>✓ تحسن معدل التشغيل في جميع المحافظات</li>
                  <li>✓ نمو القطاع السياحي بمعدل مستقر</li>
                </ul>
              </Card>
            </>
          )}

          {selectedReport === 'investment' && (
            <>
              <Card className="bg-slate-800 border-slate-700 p-6">
                <h2 className="text-2xl font-bold text-white mb-4">توزيع الاستثمارات حسب المحافظة</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={investmentData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                    <XAxis dataKey="governorate" stroke="#999" />
                    <YAxis stroke="#999" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                    <Legend />
                    <Bar dataKey="foreign" fill="#3b82f6" name="الاستثمارات الأجنبية" />
                    <Bar dataKey="local" fill="#10b981" name="الاستثمارات المحلية" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card className="bg-slate-800 border-slate-700 p-6">
                <h3 className="text-xl font-bold text-white mb-4">فرص استثمارية جديدة</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-700 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-400 mb-2">قطاع الطاقة المتجددة</h4>
                    <p className="text-sm text-gray-300">العائد المتوقع: 15-20% سنوياً</p>
                  </div>
                  <div className="bg-slate-700 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-400 mb-2">الزراعة المكثفة</h4>
                    <p className="text-sm text-gray-300">العائد المتوقع: 12-18% سنوياً</p>
                  </div>
                </div>
              </Card>
            </>
          )}

          {selectedReport === 'social' && (
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h2 className="text-2xl font-bold text-white mb-4">المؤشرات الاجتماعية</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">معدل البطالة</h3>
                  <p className="text-3xl font-bold text-red-500">8.5%</p>
                  <p className="text-gray-400 text-sm">انخفاض من 10.2% في السنة السابقة</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">معدل الفقر</h3>
                  <p className="text-3xl font-bold text-yellow-500">22.3%</p>
                  <p className="text-gray-400 text-sm">انخفاض من 25.1% في السنة السابقة</p>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Download Buttons */}
        <div className="flex gap-4 mt-8">
          <Button onClick={generatePDF} className="flex items-center gap-2 bg-red-600 hover:bg-red-700">
            <Download className="w-4 h-4" />
            تحميل PDF
          </Button>
          <Button onClick={downloadExcel} className="flex items-center gap-2 bg-green-600 hover:bg-green-700">
            <Download className="w-4 h-4" />
            تحميل Excel
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
