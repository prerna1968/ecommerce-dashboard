import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

const barData = [
  { name: 'Jan', projections: 20, actuals: 18 },
  { name: 'Feb', projections: 25, actuals: 22 },
  { name: 'Mar', projections: 20, actuals: 25 },
  { name: 'Apr', projections: 28, actuals: 30 },
  { name: 'May', projections: 22, actuals: 20 },
  { name: 'Jun', projections: 30, actuals: 28 },
]

const lineData = [
  { name: 'Jan', current: 10, previous: 15 },
  { name: 'Feb', current: 15, previous: 12 },
  { name: 'Mar', current: 12, previous: 18 },
  { name: 'Apr', current: 18, previous: 14 },
  { name: 'May', current: 25, previous: 20 },
  { name: 'Jun', current: 22, previous: 25 },
]

const pieData = [
  { name: 'Direct', value: 300.56, color: 'hsl(var(--chart-1))' },
  { name: 'Affiliate', value: 135.18, color: 'hsl(var(--chart-2))' },
  { name: 'Sponsored', value: 154.02, color: 'hsl(var(--chart-3))' },
  { name: 'E-mail', value: 48.96, color: 'hsl(var(--chart-4))' },
]

export function ProjectionsChart() {
  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Projections vs Actuals</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis hide />
            <Bar dataKey="projections" fill="hsl(var(--chart-1))" radius={[2, 2, 0, 0]} />
            <Bar dataKey="actuals" fill="hsl(var(--chart-2))" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export function RevenueChart() {
  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Revenue</CardTitle>
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-chart-1"></div>
              <span className="text-muted-foreground">Current Week</span>
              <span className="font-medium">$58,211</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-chart-2"></div>
              <span className="text-muted-foreground">Previous Week</span>
              <span className="font-medium">$68,768</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis hide />
            <Line 
              type="monotone" 
              dataKey="current" 
              stroke="hsl(var(--chart-1))" 
              strokeWidth={2}
              dot={{ fill: 'hsl(var(--chart-1))', strokeWidth: 0, r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="previous" 
              stroke="hsl(var(--chart-2))" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: 'hsl(var(--chart-2))', strokeWidth: 0, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export function TotalSalesChart() {
  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Total Sales</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="relative">
            <ResponsiveContainer width={120} height={120}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={50}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold">38.6%</span>
            </div>
          </div>
          <div className="space-y-2 flex-1 ml-6">
            {pieData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-sm text-muted-foreground">{item.name}</span>
                </div>
                <span className="text-sm font-medium">${item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}