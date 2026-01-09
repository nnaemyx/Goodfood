'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { LineChartDataPoint } from '@/lib/types';

interface OrderChartProps {
  data: LineChartDataPoint[];
}

export default function OrderChart({ data }: OrderChartProps) {
  return (
    <div className="px-6 pb-6">
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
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
          <Line
            type="monotone"
            dataKey="current"
            stroke="#5a6acf"
            strokeWidth={2}
            dot={{ fill: '#5a6acf', r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="previous"
            stroke="#d8d9db"
            strokeWidth={2}
            dot={{ fill: '#d8d9db', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}