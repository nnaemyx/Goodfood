'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { BarChartDataPoint } from '@/lib/types';

interface RevenueChartProps {
  data: BarChartDataPoint[];
}

export default function RevenueChart({ data }: RevenueChartProps) {
  return (
    <div className="px-6 pb-6">
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }} barGap={8}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e7e7" vertical={false} />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#737b8b', fontSize: 11, opacity: 0.5 }}
            dy={10}
          />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e2e7e7',
              borderRadius: '5px',
              fontSize: '11px',
            }}
          />
          <Legend
            wrapperStyle={{
              paddingTop: '20px',
              fontSize: '12px',
            }}
            iconType="circle"
            iconSize={9}
            align="left"
            formatter={(value) => (
              <span style={{ color: '#121212', opacity: 0.7, fontSize: '12px' }}>
                {value === 'current' ? 'Last 6 days' : 'Last Week'}
              </span>
            )}
          />
          <Bar dataKey="current" fill="#5a6acf" radius={[4, 4, 0, 0]} barSize={23} />
          <Bar dataKey="previous" fill="#d8d9db" radius={[4, 4, 0, 0]} barSize={23} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}