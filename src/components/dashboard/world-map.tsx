import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const locations = [
  { name: 'New York', value: '72K', top: '35%', left: '25%' },
  { name: 'San Francisco', value: '39K', top: '40%', left: '10%' },
  { name: 'Sydney', value: '25K', top: '75%', left: '85%' },
  { name: 'Singapore', value: '61K', top: '60%', left: '75%' },
]

export function WorldMap() {
  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Revenue by Location</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative h-48 bg-gradient-to-br from-muted/20 to-muted/40 rounded-lg overflow-hidden">
          {/* Simplified world map background */}
          <div className="absolute inset-0 opacity-10">
            <svg viewBox="0 0 400 200" className="w-full h-full">
              <path
                d="M50,80 Q80,60 120,80 T200,80 T280,70 T350,80 L350,120 Q320,140 280,130 T200,130 T120,140 T50,130 Z"
                fill="currentColor"
              />
              <path
                d="M70,100 Q100,90 140,100 T220,100 T300,90 T370,100 L370,140 Q340,160 300,150 T220,150 T140,160 T70,150 Z"
                fill="currentColor"
              />
            </svg>
          </div>
          
          {/* Location markers */}
          {locations.map((location, index) => (
            <div
              key={index}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 animate-pulse"
              style={{ top: location.top, left: location.left }}
            >
              <div className="relative">
                <div className="w-3 h-3 bg-primary rounded-full shadow-lg"></div>
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium whitespace-nowrap border">
                  <div className="text-center">
                    <div className="font-medium">{location.name}</div>
                    <div className="text-muted-foreground">{location.value}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 space-y-2">
          {locations.map((location, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-muted-foreground">{location.name}</span>
              </div>
              <span className="font-medium">{location.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}