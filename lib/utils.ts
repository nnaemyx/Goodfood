// Currency formatter
export const formatCurrency = (amount: number): string => {
  return `IDR ${amount.toLocaleString('id-ID')}`;
};

// Percentage formatter
export const formatPercentage = (value: number, showSign: boolean = false): string => {
  const sign = showSign && value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
};

// Order count formatter
export const formatOrderCount = (count: number): string => {
  return count.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 3 });
};