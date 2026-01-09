import Image from 'next/image';

interface RatingChartProps {
  metrics: Array<{
    name: string;
    percentage: number;
    color: string;
  }>;
}

export default function RatingChart({ metrics }: RatingChartProps) {
  return (
    <div className="flex items-center justify-center px-6 pb-6 py-4">
      <Image 
        src="/images/rating-chart.svg" 
        alt="Rating Chart" 
        width={305} 
        height={243}
        className="w-full max-w-[305px] h-auto"
      />
    </div>
  );
}