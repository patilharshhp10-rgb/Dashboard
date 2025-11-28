import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Bar,
  BarChart, 
  CartesianGrid, 
  ResponsiveContainer, 
  XAxis, 
  YAxis,
  Tooltip,
  Legend
} from "recharts";

const data = [
  { month: "Jan", seriesA: 45, seriesB: 20, seriesC: 15 },
  { month: "Feb", seriesA: 60, seriesB: 25, seriesC: 18 },
  { month: "Mar", seriesA: 65, seriesB: 28, seriesC: 22 },
  { month: "Apr", seriesA: 70, seriesB: 30, seriesC: 25 },
  { month: "May", seriesA: 40, seriesB: 15, seriesC: 12 },
  { month: "Jun", seriesA: 75, seriesB: 35, seriesC: 28 },
  { month: "Jul", seriesA: 55, seriesB: 22, seriesC: 18 },
  { month: "Aug", seriesA: 80, seriesB: 38, seriesC: 30 },
  { month: "Sep", seriesA: 45, seriesB: 18, seriesC: 14 },
  { month: "Oct", seriesA: 50, seriesB: 20, seriesC: 16 },
  { month: "Nov", seriesA: 85, seriesB: 40, seriesC: 32 },
  { month: "Dec", seriesA: 90, seriesB: 42, seriesC: 35 },
];

export function EmailSentChart() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Email Sent</CardTitle>
        <Tabs defaultValue="year">
          <TabsList>
            <TabsTrigger value="week">Week</TabsTrigger>
            <TabsTrigger value="month">Month</TabsTrigger>
            <TabsTrigger value="year">Year</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis 
              dataKey="month" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "var(--radius)",
              }}
            />
            <Legend 
              verticalAlign="bottom"
              height={36}
              iconType="circle"
            />
            <Bar dataKey="seriesA" stackId="a" fill="hsl(var(--chart-1))" name="Series A" radius={[0, 0, 0, 0]} />
            <Bar dataKey="seriesB" stackId="a" fill="hsl(var(--chart-3))" name="Series B" radius={[0, 0, 0, 0]} />
            <Bar dataKey="seriesC" stackId="a" fill="hsl(var(--chart-2))" name="Series C" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
