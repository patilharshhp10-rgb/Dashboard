import { Copy, DollarSign, Tag } from "lucide-react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { WelcomeCard } from "@/components/dashboard/WelcomeCard";
import { MonthlyEarningCard } from "@/components/dashboard/MonthlyEarningCard";
import { EmailSentChart } from "@/components/dashboard/EmailSentChart";
import { SocialSourceCard } from "@/components/dashboard/SocialSourceCard";
import { ActivityCard } from "@/components/dashboard/ActivityCard";
import { TopCitiesCard } from "@/components/dashboard/TopCitiesCard";
import { LatestTransactionCard } from "@/components/dashboard/LatestTransactionCard";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">DASHBOARD</h1>
        </div>
        <div className="text-sm text-muted-foreground">
          Dashboards / Dashboard
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <WelcomeCard />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          <StatsCard
            title="Orders"
            value="1,235"
            change="+0.2%"
            icon={Copy}
            trend="up"
            iconColor="text-primary"
          />
          <StatsCard
            title="Revenue"
            value="$35,723"
            change="+0.2%"
            icon={DollarSign}
            trend="up"
            iconColor="text-primary"
          />
        </div>
      </div>

      <div className="grid gap-6">
        <StatsCard
          title="Average Price"
          value="$16.2"
          change="+0.2%"
          icon={Tag}
          trend="up"
          iconColor="text-primary"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <EmailSentChart />
        </div>
        <div>
          <MonthlyEarningCard />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <SocialSourceCard />
        <ActivityCard />
        <TopCitiesCard />
      </div>

      <LatestTransactionCard />

      <footer className="flex items-center justify-between py-4 text-sm text-muted-foreground border-t">
        <div>2025 © Skote.</div>
        <div>Design & Develop by Themesbrand</div>
      </footer>
    </div>
  );
}
