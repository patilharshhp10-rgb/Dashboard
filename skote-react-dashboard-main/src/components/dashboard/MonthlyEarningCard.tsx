import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp } from "lucide-react";

export function MonthlyEarningCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Earning</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-2">This month</p>
          <h3 className="text-3xl font-bold">$34,252</h3>
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp className="h-4 w-4 text-success" />
            <span className="text-success text-sm font-medium">12%</span>
            <span className="text-muted-foreground text-sm">From previous period</span>
          </div>
        </div>

        <div className="flex items-center justify-center py-6">
          <div className="relative w-40 h-40">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="hsl(var(--muted))"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="8"
                strokeDasharray="251.2"
                strokeDashoffset="75.36"
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold">67%</span>
              <span className="text-xs text-muted-foreground mt-1">Series A</span>
            </div>
          </div>
        </div>

        <Button variant="outline" className="w-full">
          View More <ArrowRight className="ml-2 h-4 w-4" />
        </Button>

        <p className="text-sm text-muted-foreground text-center">
          We craft digital, graphic and dimensional thinking.
        </p>
      </CardContent>
    </Card>
  );
}
