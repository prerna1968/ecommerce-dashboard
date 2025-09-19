import { StatsCards } from "@/components/dashboard/stats-cards"
import { ProjectionsChart, RevenueChart, TotalSalesChart } from "@/components/dashboard/charts"
import { WorldMap } from "@/components/dashboard/world-map"
import { TopSellingProducts } from "@/components/dashboard/data-table"
import { ActivityFeed } from "@/components/dashboard/activity-feed"

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <StatsCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProjectionsChart />
        <WorldMap />
      </div>
      
      <RevenueChart />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TopSellingProducts />
        </div>
        <div className="space-y-6">
          <TotalSalesChart />
          <div className="lg:hidden">
            <ActivityFeed />
          </div>
        </div>
      </div>
    </div>
  )
}