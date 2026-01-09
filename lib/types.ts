// Enums
export type MenuSection = 'dashboard' | 'food-order' | 'manage-menu' | 'customer-review' | 'settings' | 'payment' | 'accounts' | 'help';
export type TimePeriod = 'afternoon' | 'evening' | 'morning';
export type ChartPeriod = 'last-6-days' | 'last-week';

// Chart data types
export interface BarChartDataPoint {
  day: string;
  current: number;
  previous: number;
}

export interface DonutChartDataPoint {
  name: string;
  value: number;
  color: string;
  [key: string]: string | number;
}

export interface LineChartDataPoint {
  day: string;
  current: number;
  previous: number;
}

export interface RatingMetric {
  name: string;
  percentage: number;
  color: string;
}

export interface FoodItem {
  id: string;
  name: string;
  price: number;
  image: string;
}

// Dashboard data
export interface DashboardData {
  revenue: {
    amount: number;
    change: number;
    dateRange: string;
    chartData: BarChartDataPoint[];
  };
  orderTime: {
    dateRange: string;
    chartData: DonutChartDataPoint[];
    activeSlice: {
      name: string;
      timeRange: string;
      orders: number;
    };
  };
  rating: {
    description: string;
    metrics: RatingMetric[];
  };
  mostOrdered: {
    description: string;
    items: FoodItem[];
  };
  order: {
    total: number;
    change: number;
    dateRange: string;
    chartData: LineChartDataPoint[];
  };
}