import Image from 'next/image';
import { formatPercentage } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value?: string | number;
  change?: number;
  dateRange?: string;
  description?: string;
  showViewReport?: boolean;
  children?: React.ReactNode;
}

export default function StatCard({
  title,
  value,
  change,
  dateRange,
  description,
  showViewReport = false,
  children,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-normal tracking-[0.5px] text-(--color-text-dark)">{title}</h3>
        {showViewReport && (
          <a
            href="#"
            className="text-xs font-medium tracking-[0.5px] text-(--color-primary) hover:underline"
          >
            View Report
          </a>
        )}
      </div>

      {/* Value and Change */}
      {value !== undefined && (
        <div className="mb-3">
          <p className="text-xl font-medium tracking-[0.5px] leading-7 text-(--color-text-dark)">
            {value}
          </p>
          {change !== undefined && (
            <div className="flex items-center gap-2 mt-2">
              <Image
                src={change >= 0 ? '/icons/arrow-up.svg' : '/icons/arrow-down.svg'}
                alt={change >= 0 ? 'Increase' : 'Decrease'}
                width={7}
                height={10}
                className={change >= 0 ? '[filter:brightness(0)_saturate(100%)_invert(65%)_sepia(73%)_saturate(452%)_hue-rotate(88deg)_brightness(94%)_contrast(87%)]' : '[filter:brightness(0)_saturate(100%)_invert(19%)_sepia(98%)_saturate(7426%)_hue-rotate(356deg)_brightness(107%)_contrast(114%)]'}
              />
              <span
                className={`text-xs font-bold tracking-[0.5px] leading-3 ${
                  change >= 0 ? 'text-(--color-success)' : 'text-(--color-error)'
                }`}
              >
                {formatPercentage(Math.abs(change))} vs last week
              </span>
            </div>
          )}
        </div>
      )}

      {/* Description */}
      {description && (
        <p className="text-xs font-normal tracking-[0.5px] opacity-50 text-(--color-text-dark) mb-4">
          {description}
        </p>
      )}

      {/* Date Range */}
      {dateRange && (
        <p className="text-[13px] font-normal tracking-[0.5px] opacity-50 text-(--color-text-dark) mb-6">
          {dateRange}
        </p>
      )}

      {/* Children (Charts, Lists, etc.) */}
      <div className="-mx-6">
        {children}
      </div>
    </div>
  );
}