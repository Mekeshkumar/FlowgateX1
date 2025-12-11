import { KpiCard } from "@/components/features/kpi-card";
import { RevenueChart } from "@/components/features/revenue-chart";
import { RecentBookings } from "@/components/features/recent-bookings";
import { DollarSign, Users, Calendar, Activity } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Organizer Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, here's a look at your event performance.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Total Revenue" value="$45,231.89" change="+20.1%" icon={DollarSign} />
        <KpiCard title="Total Attendees" value="+2350" change="+180.1%" icon={Users} />
        <KpiCard title="Active Events" value="12" change="+2 since last week" icon={Calendar} />
        <KpiCard title="Check-in Rate" value="92.1%" change="+5.2%" icon={Activity} />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
            <RevenueChart />
        </div>
        <div className="lg:col-span-2">
            <RecentBookings />
        </div>
      </div>
    </div>
  );
}
