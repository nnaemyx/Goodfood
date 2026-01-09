import { DashboardData } from './types';

export const getMockDashboardData = (): DashboardData => {
  return {
    revenue: {
      amount: 7852000,
      change: 2.1,
      dateRange: 'Sales from 1-12 Dec, 2020',
      chartData: [
        { day: '01', current: 91, previous: 70 },
        { day: '02', current: 70, previous: 85 },
        { day: '03', current: 85, previous: 60 },
        { day: '04', current: 60, previous: 80 },
        { day: '05', current: 101, previous: 75 },
        { day: '06', current: 111, previous: 95 },
        { day: '07', current: 95, previous: 85 },
        { day: '08', current: 85, previous: 65 },
        { day: '09', current: 101, previous: 90 },
        { day: '10', current: 81, previous: 70 },
        { day: '11', current: 111, previous: 85 },
        { day: '12', current: 111, previous: 95 }
      ]
    },
    orderTime: {
      dateRange: 'From 1-6 Dec, 2020',
      chartData: [
        { name: 'Afternoon', value: 40, color: '#5a6acf' },
        { name: 'Evening', value: 32, color: '#8593ed' },
        { name: 'Morning', value: 28, color: '#c7ceff' }
      ],
      activeSlice: {
        name: 'Afternoon',
        timeRange: '1pm - 4pm',
        orders: 1890
      }
    },
    rating: {
      description: 'Lorem ipsum dolor sit amet, consectetur',
      metrics: [
        { name: 'Hygiene', percentage: 85, color: '#6463d6' },
        { name: 'Packaging', percentage: 92, color: '#2fbfde' },
        { name: 'Food Taste', percentage: 85, color: '#f99c30' }
      ]
    },
    mostOrdered: {
      description: 'Adipiscing elit, sed do eiusmod tempor',
      items: [
        { id: '1', name: 'Fresh Salad Bowl', price: 45000, image: '/images/salad.svg' },
        { id: '2', name: 'Chicken Noodles', price: 75000, image: '/images/chicken-noodles.svg' },
        { id: '3', name: 'Smoothie Fruits', price: 45000, image: '/images/smoothie.svg' },
        { id: '4', name: 'Hot Chicken Wings', price: 45000, image: '/images/hot-wings.svg' }
      ]
    },
    order: {
      total: 2568,
      change: -2.1,
      dateRange: 'Sales from 1-6 Dec, 2020',
      chartData: [
        { day: '01', current: 75, previous: 65 },
        { day: '02', current: 60, previous: 70 },
        { day: '03', current: 85, previous: 75 },
        { day: '04', current: 70, previous: 80 },
        { day: '05', current: 90, previous: 85 },
        { day: '06', current: 97, previous: 75 }
      ]
    }
  };
};