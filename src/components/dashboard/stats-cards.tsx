import { TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface StatsCardProps {
  title: string
  value: string
  change: string
  isPositive: boolean
  subtitle?: string
}

export function StatsCard({ title, value, change, isPositive, subtitle }: StatsCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow animate-scale-in">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">{title}</p>
            <p className="text-3xl font-bold mt-2">{value}</p>
            {subtitle && (
              <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
            )}
          </div>
          <div className={`flex items-center gap-1 text-sm font-medium ${
            isPositive ? 'text-success' : 'text-destructive'
          }`}>
            {isPositive ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            {change}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatsCard
        title="Customers"
        value="3,781"
        change="+11.01%"
        isPositive={true}
      />
      <StatsCard
        title="Orders"
        value="1,219"
        change="-0.03%"
        isPositive={false}
      />
      <StatsCard
        title="Revenue"
        value="$695"
        change="+15.03%"
        isPositive={true}
      />
      <StatsCard
        title="Growth"
        value="30.1%"
        change="+6.08%"
        isPositive={true}
      />
    </div>
  )
}