import Image from 'next/image';
import { FoodItem } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

interface FoodListProps {
  items: FoodItem[];
}

export default function FoodList({ items }: FoodListProps) {
  return (
    <div className="space-y-0 px-6 pb-6">
      {items.map((item, index) => (
        <div key={item.id}>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0">
                <Image src={item.image} alt={item.name} width={28} height={28} />
              </div>
              <span className="text-xs font-normal tracking-[0.5px] text-(--color-text-secondary)">
                {item.name}
              </span>
            </div>
            <span className="text-xs font-normal tracking-[0.5px] opacity-70 text-(--color-text-secondary)">
              {formatCurrency(item.price)}
            </span>
          </div>
          {index < items.length - 1 && (
            <div className="border-b border-(--color-border-medium)" />
          )}
        </div>
      ))}
    </div>
  );
}