"use client";

import dynamic from "next/dynamic";
import { Shield, TrendingUp, UserPlus, AlertTriangle, CheckCircle } from "lucide-react";
import Topbar   from "@/components/ui/Topbar";
import StatCard from "@/components/ui/StatCard";
import { MOCK_ACTIVITY, MOCK_METRICS } from "@/lib/mock-data";

const RevenueChart = dynamic(() => import("@/components/charts/RevenueChart"), { ssr: false });

const ACTIVITY_ICONS: Record<string, React.ElementType> = {
  shield: Shield, chart: TrendingUp, user: UserPlus, alert: AlertTriangle, check: CheckCircle,
};

export default function AnalyticsPage() {
  const m = MOCK_METRICS;

  return (
    <>
      <Topbar title="Analytics" subtitle="Detailed performance metrics and trends." />
      <div className="flex-1 p-6 overflow-y-auto space-y-6">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard label="Page Views"    value="2.4M"  delta="+18%" accent="#6C63FF" positive />
          <StatCard label="Avg Session"   value="4m 32s" delta="+5%" accent="#00D9B0" positive />
          <StatCard label="Bounce Rate"   value="28.3%" delta="-3%"  accent="#FF6B6B" positive={false} />
        </div>

        <div className="bg-white dark:bg-[#181C25] border border-[#E2E5EE] dark:border-[#252A36] rounded-xl p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-[#7B8196] mb-4">
            12-Month Revenue Trend
          </p>
          <RevenueChart revenueData={m.revenueByMonth} churnData={m.churnByMonth} />
        </div>

        <div className="bg-white dark:bg-[#181C25] border border-[#E2E5EE] dark:border-[#252A36] rounded-xl p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-[#7B8196] mb-4">
            Full Activity Feed
          </p>
          <div className="divide-y divide-[#E2E5EE] dark:divide-[#252A36]/40">
            {MOCK_ACTIVITY.map((a) => {
              const Icon = ACTIVITY_ICONS[a.icon] ?? CheckCircle;
              return (
                <div key={a.id} className="flex items-center gap-3 py-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${a.color}22` }}>
                    <Icon size={15} style={{ color: a.color }} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{a.label}</p>
                    <p className="text-xs text-gray-500 dark:text-[#7B8196]">{a.sub}</p>
                  </div>
                  <span className="text-xs text-gray-400">{a.time}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </>
  );
}
