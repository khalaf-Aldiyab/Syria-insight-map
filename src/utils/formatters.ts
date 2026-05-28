export const formatCurrency = (value: number, currency = 'USD'): string => {
  return new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency,
  }).format(value);
};

export const formatNumber = (value: number, decimals = 0): string => {
  return new Intl.NumberFormat('ar-SA', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
};

export const formatPercent = (value: number, decimals = 1): string => {
  return `${formatNumber(value, decimals)}%`;
};

export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d);
};

export const formatPopulation = (value: number): string => {
  if (value >= 1000000) {
    return `${formatNumber(value / 1000000, 1)}M`;
  }
  if (value >= 1000) {
    return `${formatNumber(value / 1000, 1)}K`;
  }
  return formatNumber(value);
};

export const calculateROI = (
  investment: number,
  roi: number,
  months: number
): number => {
  return investment * (roi / 100) * (months / 12);
};

export const calculateBreakEven = (
  monthlyRevenue: number,
  monthlyExpense: number,
  initialInvestment: number
): number => {
  const monthlyProfit = monthlyRevenue - monthlyExpense;
  return monthlyProfit > 0 ? Math.ceil(initialInvestment / monthlyProfit) : Infinity;
};
