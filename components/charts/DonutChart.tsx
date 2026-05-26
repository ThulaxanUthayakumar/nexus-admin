"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const PLAN_DATA = [
  { name: "Enterprise", value: 45, color: "#6C63FF" },
  { name: "Pro",        value: 32, color: "#00D9B0" },
  { name: "Starter",    value: 23, color: "#FFBB33" },
];

export default function DonutChart() {
  return (
    <div className="flex items-center gap-6">
      <ResponsiveContainer width={120} height={120}>
        <PieChart>
          <Pie
            data={PLAN_DATA}
            cx="50%" cy="50%"
            innerRadius={35} outerRadius={55}
            paddingAngle={3}
            dataKey="value"
            startAngle={90} endAngle={-270}
          >
            {PLAN_DATA.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: "#181C25", border: "1px solid #252A36", borderRadius: 8, fontSize: 12 }}
            formatter={(v: number) => [`${v}%`, ""]}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="flex-1 space-y-3">
        {PLAN_DATA.map((d) => (
          <div key={d.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ background: d.color }} />
              <span className="text-sm text-gray-700 dark:text-[#E8EAF0]">{d.name}</span>
            </div>
            <span className="text-sm font-semibold" style={{ color: d.color }}>{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
