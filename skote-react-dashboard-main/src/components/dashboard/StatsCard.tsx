import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
  trend: "up" | "down";
  iconColor?: string;
}

export function StatsCard({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  trend,
  iconColor = "text-primary"
}: StatsCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <h3 className="text-2xl font-bold mt-2">{value}</h3>
            <p className={cn(
              "text-sm mt-2",
              trend === "up" ? "text-success" : "text-destructive"
            )}>
              {change}
            </p>
          </div>
          <div className={cn(
            "h-12 w-12 rounded-full flex items-center justify-center",
            iconColor === "text-primary" && "bg-primary/10",
            iconColor === "text-success" && "bg-success/10",
            iconColor === "text-warning" && "bg-warning/10",
            iconColor === "text-destructive" && "bg-destructive/10"
          )}>
            <Icon className={cn("h-6 w-6", iconColor)} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
