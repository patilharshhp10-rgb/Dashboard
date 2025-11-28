import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Circle } from "lucide-react";

const activities = [
  {
    date: "22 Nov",
    title: "Responded to need \"Volunteer Activities\"",
  },
  {
    date: "17 Nov",
    title: "Everyone realizes why a new common language would be desirable...",
    action: "Read More"
  },
  {
    date: "15 Nov",
    title: "Joined the group \"Boardsmanship Forum\"",
  },
  {
    date: "22 Nov",
    title: "Responded to need \"In-Kind Opportunity\"",
  },
];

export function ActivityCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex gap-3">
            <div className="flex flex-col items-center">
              <Circle className="h-8 w-8 rounded-full bg-muted p-2 text-muted-foreground" />
              {index < activities.length - 1 && (
                <div className="w-px h-full bg-border mt-1" />
              )}
            </div>
            <div className="flex-1 pb-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold">{activity.date}</span>
                {activity.action && (
                  <Button variant="link" size="sm" className="h-auto p-0 text-primary">
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {activity.title}
                {activity.action && (
                  <span className="text-primary ml-1">{activity.action}</span>
                )}
              </p>
            </div>
          </div>
        ))}
        
        <Button variant="outline" className="w-full mt-4">
          View More <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
