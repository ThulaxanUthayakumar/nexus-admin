"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { Shield, TrendingUp, UserPlus, AlertTriangle, CheckCircle } from "lucide-react";
import Topbar    from "@/components/ui/Topbar";
import StatCard  from "@/components/ui/StatCard";
import DonutChart from "@/components/charts/DonutChart";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchMetrics } from "@/store/slices/metricsSlice";
import { MOCK_ACTIVITY, MOCK_METRICS } from "@/lib/mock-data";

const RevenueChart = dynamic(() => import("@/components/charts/RevenueChart"), { ssr: false });

const ACTIVITY_ICONS: Record<string, React.ElementType> = {
  shield: Shield,
  chart:  TrendingUp,
  user:   UserPlus,
  alert:  AlertTriangle,
  check:  CheckCircle,
};

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const metrics  = useAppSelector((s) => s.metrics.data) ?? MOCK_METRICS;

  useEffect(() => { dispatch(fetchMetrics()); }, [dispatch]);

  const stats = [
    { label:"Monthly Revenue", value:`$${metrics.mrr / 1000}k`,  delta:"+12.4%", accent:"#6C63FF", spark: metrics.revenueByMonth },
    { label:"Active Users",    value: metrics.users,              delta:"+8.1%",  accent:"#00D9B0", spark: metrics.usersByMonth },
    { label:"Churn Rate",      value:`${metrics.churn}%`,         delta:"-0.3%",  accent:"#FF6B6B", spark: metrics.churnByMonth, positive:false },
    { label:"Uptime",          value:`${metrics.uptime}%`,        delta:"99.97%", accent:"#FFBB33", spark:[99,100,99,100,100,99,100,99,100,100,99,100] },
  ];

  return (
    <>
      <Topbar title="Dashboard" subtitle="Welcome back, John. Here's what's happening." />
      <div className="flex-1 p-6 overflow-y-auto space-y-6">

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <StatCard key={i} {...s} positive={s.positive !== false} sparkData={s.spark} />
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Revenue chart - 2 cols */}
          <div className="lg:col-span-2 bg-white dark:bg-[#181C25] border border-[#E2E5EE] dark:border-[#252A36] rounded-xl p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-[#7B8196] mb-4">
              Revenue vs Churn
            </p>
            <RevenueChart revenueData={metrics.revenueByMonth} churnData={metrics.churnByMonth} />
          </div>

          {/* Donut + activity */}
          <div className="bg-white dark:bg-[#181C25] border border-[#E2E5EE] dark:border-[#252A36] rounded-xl p-5 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-[#7B8196] mb-4">
                Plan Distribution
              </p>
              <DonutChart />
            </div>

            <div className="border-t border-[#E2E5EE] dark:border-[#252A36] pt-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-[#7B8196] mb-3">
                Recent Activity
              </p>
              <div className="space-y-3">
                {MOCK_ACTIVITY.slice(0, 3).map((a) => {
                  const Icon = ACTIVITY_ICONS[a.icon] ?? CheckCircle;
                  return (
                    <div key={a.id} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${a.color}22` }}>
                        <Icon size={14} style={{ color: a.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">{a.label}</p>
                        <p className="text-xs text-gray-500 dark:text-[#7B8196] truncate">{a.sub}</p>
                      </div>
                      <span className="text-xs text-gray-400 flex-shrink-0">{a.time}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
