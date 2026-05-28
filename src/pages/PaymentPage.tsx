import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

interface Transaction {
  id: string;
  type: 'deposit' | 'investment' | 'withdrawal' | 'profit';
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  description: string;
}

const PaymentPage = () => {
  const [activeTab, setActiveTab] = useState<'payment' | 'history' | 'billing'>('payment');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [amount, setAmount] = useState('');

  const transactions: Transaction[] = [
    {
      id: '1',
      type: 'deposit',
      amount: 50000,
      date: '2026-04-25',
      status: 'completed',
      description: 'إيداع رصيد',
    },
    {
      id: '2',
      type: 'investment',
      amount: 35000,
      date: '2026-04-20',
      status: 'completed',
      description: 'استثمار في مشروع زراعي',
    },
    {
      id: '3',
      type: 'profit',
      amount: 8000,
      date: '2026-04-15',
      status: 'completed',
      description: 'أرباح من المشروع الأول',
    },
    {
      id: '4',
      type: 'withdrawal',
      amount: 10000,
      date: '2026-04-10',
      status: 'completed',
      description: 'سحب أرباح',
    },
  ];

  const invoices = [
    {
      id: 'INV-2026-001',
      date: '2026-04-25',
      amount: 50000,
      status: 'مدفوع',
      items: [{ description: 'إيداع رصيد', amount: 50000 }],
    },
    {
      id: 'INV-2026-002',
      date: '2026-04-20',
      amount: 35000,
      status: 'مدفوع',
      items: [{ description: 'استثمار في مشروع زراعي', amount: 35000 }],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">💳 الدفع والفواتير</h1>
          <p className="text-gray-400">إدارة الدفع والمعاملات المالية بسهولة</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-700">
          {[
            { id: 'payment' as const, label: 'إجراء دفع' },
            { id: 'history' as const, label: 'السجل' },
            { id: 'billing' as const, label: 'الفواتير' },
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

        {/* Payment Tab */}
        {activeTab === 'payment' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="bg-slate-800 border-slate-700 p-6">
                <h2 className="text-2xl font-bold text-white mb-6">إضافة رصيد جديد</h2>

                {/* Amount Selection */}
                <div className="mb-6">
                  <label className="block text-white font-semibold mb-3">المبلغ</label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="أدخل المبلغ"
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 mb-3"
                  />

                  {/* Quick amounts */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {[10000, 25000, 50000, 100000].map((quickAmount) => (
                      <button
                        key={quickAmount}
                        onClick={() => setAmount(quickAmount.toString())}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-semibold"
                      >
                        ${(quickAmount / 1000).toFixed(0)}K
                      </button>
                    ))}
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mb-6">
                  <label className="block text-white font-semibold mb-3">طريقة الدفع</label>
                  <div className="space-y-3">
                    {[
                      { id: 'card', name: 'بطاقة ائتمان', icon: '💳' },
                      { id: 'bank', name: 'تحويل بنكي', icon: '🏦' },
                      { id: 'wallet', name: 'محفظة رقمية', icon: '💰' },
                    ].map((method) => (
                      <label
                        key={method.id}
                        className="flex items-center p-4 bg-slate-700 hover:bg-slate-600 rounded-lg cursor-pointer transition"
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={paymentMethod === method.id}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-4 h-4"
                        />
                        <span className="ml-3">{method.icon}</span>
                        <span className="text-white font-semibold">{method.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Payment Details */}
                {paymentMethod === 'card' && (
                  <div className="mb-6 space-y-3">
                    <input
                      type="text"
                      placeholder="رقم البطاقة"
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500"
                      />
                      <input
                        type="text"
                        placeholder="CVV"
                        className="px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500"
                      />
                    </div>
                  </div>
                )}

                <Button className="w-full bg-green-600 hover:bg-green-700 py-3 font-bold text-lg">
                  تأكيد الدفع
                </Button>
              </Card>
            </div>

            {/* Summary */}
            <div>
              <Card className="bg-gradient-to-br from-green-600 to-emerald-600 border-none p-6 text-white">
                <h3 className="text-lg font-bold mb-4">ملخص الطلب</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>المبلغ:</span>
                    <span>${amount || '0'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>الرسوم:</span>
                    <span>${amount ? (Number(amount) * 0.02).toFixed(0) : '0'}</span>
                  </div>
                  <div className="border-t border-green-500 pt-3 flex justify-between font-bold">
                    <span>الإجمالي:</span>
                    <span>
                      ${amount ? (Number(amount) * 1.02).toFixed(0) : '0'}
                    </span>
                  </div>
                </div>
              </Card>

              <Card className="bg-slate-800 border-slate-700 p-6 mt-6">
                <h3 className="text-lg font-bold text-white mb-4">معلومات الأمان</h3>
                <div className="space-y-2 text-sm text-gray-400">
                  <p>✓ تشفير 256-bit</p>
                  <p>✓ موثق من البنوك</p>
                  <p>✓ حماية ضد الاحتيال</p>
                  <p>✓ ضمان استعادة الأموال</p>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <Card className="bg-slate-800 border-slate-700 p-6">
            <h2 className="text-2xl font-bold text-white mb-6">سجل المعاملات</h2>
            <div className="space-y-3">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-2xl">
                      {tx.type === 'deposit' ? '📥' : tx.type === 'investment' ? '📊' : tx.type === 'profit' ? '📈' : '📤'}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{tx.description}</h4>
                      <p className="text-gray-400 text-sm">
                        {new Date(tx.date).toLocaleDateString('ar-SA')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${
                      tx.type === 'deposit' || tx.type === 'profit'
                        ? 'text-green-400'
                        : 'text-white'
                    }`}>
                      {tx.type === 'deposit' || tx.type === 'profit' ? '+' : '-'}
                      ${tx.amount.toLocaleString()}
                    </p>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      tx.status === 'completed'
                        ? 'bg-green-600 text-white'
                        : tx.status === 'pending'
                        ? 'bg-yellow-600 text-white'
                        : 'bg-red-600 text-white'
                    }`}>
                      {tx.status === 'completed' ? 'مكتمل' : tx.status === 'pending' ? 'قيد الانتظار' : 'فشل'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Billing Tab */}
        {activeTab === 'billing' && (
          <Card className="bg-slate-800 border-slate-700 p-6">
            <h2 className="text-2xl font-bold text-white mb-6">الفواتير</h2>
            <div className="space-y-4">
              {invoices.map((invoice) => (
                <div key={invoice.id} className="border border-slate-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-white">{invoice.id}</h4>
                      <p className="text-gray-400 text-sm">
                        {new Date(invoice.date).toLocaleDateString('ar-SA')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-white">${invoice.amount.toLocaleString()}</p>
                      <span className="inline-block px-3 py-1 bg-green-600 text-white rounded-full text-xs font-semibold">
                        {invoice.status}
                      </span>
                    </div>
                  </div>
                  <div className="border-t border-slate-700 pt-3 space-y-2">
                    {invoice.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm text-gray-400">
                        <span>{item.description}</span>
                        <span>${item.amount.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                    تحميل الفاتورة
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;
