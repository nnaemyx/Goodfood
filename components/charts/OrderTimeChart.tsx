'use client';

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { DonutChartDataPoint } from '@/lib/types';
import { formatOrderCount } from '@/lib/utils';

interface OrderTimeChartProps {
  data: DonutChartDataPoint[];
  activeSlice: {
    name: string;
    timeRange: string;
    orders: number;
  };
}

export default function OrderTimeChart({ data, activeSlice }: OrderTimeChartProps) {
  return (
    <div className="relative px-6 pb-6">
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={75}
            paddingAngle={0}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      
      {/* Tooltip Overlay */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-(--color-bg-tooltip) rounded-lg px-4 py-3 text-white min-w-[140px]">
        <p className="text-xs font-medium tracking-[0.3px] leading-[13px]">{activeSlice.name}</p>
        <p className="text-xs font-normal tracking-[0.3px] leading-3 opacity-50 mt-1">
          {activeSlice.timeRange}
        </p>
        <p className="text-base font-medium tracking-[0.3px] leading-4 mt-2">
          {formatOrderCount(activeSlice.orders)} orders
        </p>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-8 mt-6">
        {data.map((item) => (
          <div key={item.name} className="flex items-start flex-col">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-xs font-medium tracking-[0.5px] leading-3 opacity-70 text-(--color-text-dark)">
                {item.name}
              </span>
            </div>
            <span className="text-xs font-normal tracking-[0.5px] leading-3 opacity-70 text-(--color-text-dark) ml-4">
              {item.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}