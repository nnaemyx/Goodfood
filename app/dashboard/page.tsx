import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import StatCard from '@/components/StatCard';
import RevenueChart from '@/components/charts/RevenueChart';
import OrderTimeChart from '@/components/charts/OrderTimeChart';
import RatingChart from '@/components/charts/RatingChart';
import OrderChart from '@/components/charts/OrderChart';
import FoodList from '@/components/FoodList';
import { getMockDashboardData } from '@/lib/mockData';
import { formatCurrency } from '@/lib/utils';

export default function DashboardPage() {
  const data = getMockDashboardData();

  return (
    <div className="min-h-screen bg-white">
      <Sidebar />
      
      <div className="ml-60">
        <Header />
        
        <main className="p-8">
          <h1 className="text-lg font-medium tracking-[0.5px] leading-[23px] text-(--color-text-primary) mb-6">
            Dashboard
          </h1>

          {/* Grid Layout */}
          <div className="grid grid-cols-12 gap-6">
            {/* Revenue Card - Spans 8 columns */}
            <div className="col-span-8">
              <StatCard
                title="Revenue"
                value={formatCurrency(data.revenue.amount)}
                change={data.revenue.change}
                dateRange={data.revenue.dateRange}
                showViewReport
              >
                <RevenueChart data={data.revenue.chartData} />
              </StatCard>
            </div>

            {/* Order Time Card - Spans 4 columns */}
            <div className="col-span-4">
              <StatCard
                title="Order Time"
                dateRange={data.orderTime.dateRange}
                showViewReport
              >
                <OrderTimeChart
                  data={data.orderTime.chartData}
                  activeSlice={data.orderTime.activeSlice}
                />
              </StatCard>
            </div>

            {/* Your Rating Card - Spans 4 columns */}
            <div className="col-span-4">
              <StatCard
                title="Your Rating"
                description={data.rating.description}
              >
                <RatingChart metrics={data.rating.metrics} />
              </StatCard>
            </div>

            {/* Most Ordered Food Card - Spans 4 columns */}
            <div className="col-span-4">
              <StatCard
                title="Most Ordered Food"
                description={data.mostOrdered.description}
              >
                <FoodList items={data.mostOrdered.items} />
              </StatCard>
            </div>

            {/* Order Card - Spans 4 columns */}
            <div className="col-span-4">
              <StatCard
                title="Order"
                value={data.order.total.toLocaleString()}
                change={data.order.change}
                dateRange={data.order.dateRange}
                showViewReport
              >
                <OrderChart data={data.order.chartData} />
              </StatCard>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}