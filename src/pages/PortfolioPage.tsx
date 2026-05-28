import { useState } from 'react';
import { TrendingUp, Wallet, Eye, EyeOff, Download } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PortfolioPage = () => {
  const [showValues, setShowValues] = useState(true);

  const portfolioData = [
    { date: 'يناير', value: 100000 },
    { date: 'فبراير', value: 112000 },
    { date: 'مارس', value: 118000 },
    { date: 'أبريل', value: 135000 },
    { date: 'مايو', value: 142000 },
    { date: 'يونيو', value: 156000 },
  ];

  const investments = [
    {
      id: '1',
      name: 'مشروع تطوير زراعي',
      sector: 'الزراعة',
      amount: 50000,
      currentValue: 58000,
      roi: 16,
      status: 'نشط',
      date: '2025-06-15',
    },
    {
      id: '2',
      name: 'مشروع طاقة شمسية',
      sector: 'الطاقة',
      amount: 75000,
      currentValue: 87000,
      roi: 16,
      status: 'نشط',
      date: '2025-08-20',
    },
    {
      id: '3',
      name: 'مشروع سياحي فندقي',
      sector: 'السياحة',
      amount: 45000,
      currentValue: 51000,
      roi: 13.3,
      status: 'قيد الإنشاء',
      date: '2025-10-10',
    },
  ];

  const totalInvestment = investments.reduce((sum, inv) => sum + inv.amount, 0);
  const totalValue = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalProfit = totalValue - totalInvestment;
  const totalROI = (totalProfit / totalInvestment) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">💼 محفظتي الاستثمارية</h1>
          <p className="text-gray-400">متابعة جميع استثماراتك والأرباح المحققة</p>
        </div>

        {/* Portfolio Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-none p-6 text-white">
            <p className="text-blue-200 text-sm mb-2">إجمالي الاستثمارات</p>
            <div className="flex items-center justify-between">
              <p className="text-3xl font-bold">
                {showValues ? `$${totalInvestment.toLocaleString()}` : '****'}
              </p>
              <Wallet className="w-8 h-8 opacity-70" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-green-600 to-green-700 border-none p-6 text-white">
            <p className="text-green-200 text-sm mb-2">القيمة الحالية</p>
            <p className="text-3xl font-bold">
              {showValues ? `$${totalValue.toLocaleString()}` : '****'}
            </p>
          </Card>

          <Card className="bg-gradient-to-br from-purple-600 to-purple-700 border-none p-6 text-white">
            <p className="text-purple-200 text-sm mb-2">الأرباح المحققة</p>
            <p className="text-3xl font-bold">
              {showValues ? `$${totalProfit.toLocaleString()}` : '****'}
            </p>
          </Card>

          <Card className="bg-gradient-to-br from-orange-600 to-orange-700 border-none p-6 text-white">
            <p className="text-orange-200 text-sm mb-2">العائد الإجمالي</p>
            <p className="text-3xl font-bold">{totalROI.toFixed(1)}%</p>
          </Card>
        </div>

        {/* Toggle Visibility */}
        <div className="flex justify-end gap-2 mb-8">
          <Button
            onClick={() => setShowValues(!showValues)}
            className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600"
          >
            {showValues ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showValues ? 'إخفاء' : 'إظهار'}
          </Button>
          <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
            <Download className="w-4 h-4" />
            تحميل التقرير
          </Button>
        </div>

        {/* Chart */}
        <Card className="bg-slate-800 border-slate-700 p-6 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">نمو المحفظة</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={portfolioData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="date" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
              <Legend />
              <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} name="قيمة المحفظة" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Investments List */}
        <h2 className="text-2xl font-bold text-white mb-4">الاستثمارات النشطة</h2>
        <div className="space-y-4">
          {investments.map((inv) => (
            <Card key={inv.id} className="bg-slate-800 border-slate-700 p-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div>
                  <h3 className="font-bold text-white mb-1">{inv.name}</h3>
                  <p className="text-gray-400 text-sm">{inv.sector}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">المبلغ المستثمر</p>
                  <p className="font-bold text-white">${inv.amount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">القيمة الحالية</p>
                  <p className="font-bold text-green-400">${inv.currentValue.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">العائد</p>
                  <p className="font-bold text-white flex items-center gap-1">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    {inv.roi.toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">الحالة</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    inv.status === 'نشط'
                      ? 'bg-green-600 text-white'
                      : 'bg-yellow-600 text-white'
                  }`}>
                    {inv.status}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;
