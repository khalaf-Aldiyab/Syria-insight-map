import { useState } from 'react';
import { Calculator, TrendingUp } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

export const InvestmentCalculator = () => {
  const [initialInvestment, setInitialInvestment] = useState(100000);
  const [annualReturn, setAnnualReturn] = useState(15);
  const [years, setYears] = useState(5);
  const [investmentType, setInvestmentType] = useState('simple');

  const calculateReturns = () => {
    if (investmentType === 'simple') {
      return initialInvestment + (initialInvestment * annualReturn * years) / 100;
    } else {
      return initialInvestment * Math.pow(1 + annualReturn / 100, years);
    }
  };

  const finalAmount = calculateReturns();
  const totalProfit = finalAmount - initialInvestment;
  const totalReturnPercentage = (totalProfit / initialInvestment) * 100;

  return (
    <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 p-6">
      <div className="flex items-center gap-3 mb-6">
        <Calculator className="w-6 h-6 text-blue-400" />
        <h2 className="text-2xl font-bold text-white">حاسبة الاستثمار</h2>
      </div>

      <div className="space-y-6">
        {/* Investment Type Selector */}
        <div>
          <label className="block text-sm font-semibold text-white mb-3">نوع الحساب</label>
          <div className="flex gap-3">
            {[
              { id: 'simple', label: 'فائدة بسيطة' },
              { id: 'compound', label: 'فائدة مركبة' },
            ].map((type) => (
              <button
                key={type.id}
                onClick={() => setInvestmentType(type.id)}
                className={`px-4 py-2 rounded-lg transition ${
                  investmentType === type.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Initial Investment */}
        <div>
          <label className="block text-sm font-semibold text-white mb-2">
            رأس المال الأولي: {initialInvestment.toLocaleString()} $
          </label>
          <input
            type="range"
            min="10000"
            max="1000000"
            step="10000"
            value={initialInvestment}
            onChange={(e) => setInitialInvestment(Number(e.target.value))}
            className="w-full"
          />
          <input
            type="number"
            value={initialInvestment}
            onChange={(e) => setInitialInvestment(Number(e.target.value))}
            className="w-full mt-2 px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Annual Return */}
        <div>
          <label className="block text-sm font-semibold text-white mb-2">
            العائد السنوي: {annualReturn}%
          </label>
          <input
            type="range"
            min="0"
            max="50"
            step="0.5"
            value={annualReturn}
            onChange={(e) => setAnnualReturn(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Years */}
        <div>
          <label className="block text-sm font-semibold text-white mb-2">
            عدد السنوات: {years}
          </label>
          <input
            type="range"
            min="1"
            max="30"
            step="1"
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Results */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-blue-100">رأس المال الأولي</span>
            <span className="text-2xl font-bold text-white">
              {initialInvestment.toLocaleString()} $
            </span>
          </div>
          <div className="h-px bg-blue-500"></div>
          <div className="flex items-center justify-between">
            <span className="text-blue-100">إجمالي الربح</span>
            <span className="text-2xl font-bold text-green-300">
              {totalProfit.toLocaleString('en-US', { maximumFractionDigits: 0 })} $
            </span>
          </div>
          <div className="h-px bg-blue-500"></div>
          <div className="flex items-center justify-between">
            <span className="text-blue-100">المبلغ النهائي</span>
            <span className="text-3xl font-bold text-white">
              {finalAmount.toLocaleString('en-US', { maximumFractionDigits: 0 })} $
            </span>
          </div>
          <div className="h-px bg-blue-500"></div>
          <div className="flex items-center justify-between">
            <span className="text-blue-100">النسبة الإجمالية</span>
            <span className="text-2xl font-bold text-yellow-300">
              {totalReturnPercentage.toFixed(1)}%
            </span>
          </div>
        </div>

        <Button className="w-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2">
          <TrendingUp className="w-4 h-4" />
          ابدأ الاستثمار
        </Button>
      </div>
    </Card>
  );
};
