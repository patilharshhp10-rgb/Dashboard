import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const cities = [
  { name: "San Francisco", value: 1456, progress: 85, color: "bg-chart-1" },
  { name: "Los Angeles", value: 1123, progress: 70, color: "bg-chart-2" },
  { name: "San Diego", value: 1026, progress: 65, color: "bg-chart-3" },
];

export function TopCitiesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Cities Selling Product</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <MapPin className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-3xl font-bold">1,456</h3>
          <p className="text-sm text-muted-foreground">San Francisco</p>
        </div>

        <div className="space-y-4">
          {cities.map((city) => (
            <div key={city.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{city.name}</span>
                <span className="text-sm font-semibold">{city.value.toLocaleString()}</span>
              </div>
              <Progress value={city.progress} className="h-2" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
