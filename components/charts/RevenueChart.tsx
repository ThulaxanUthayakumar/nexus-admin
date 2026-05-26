"use client";

import {
  ComposedChart, Bar, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { MONTHS } from "@/lib/mock-data";

interface Props {
  revenueData: number[];
  churnData:   number[];
}

export default function RevenueChart({ revenueData, churnData }: Props) {
  const data = MONTHS.map((month, i) => ({
    month,
    revenue: revenueData[i] ?? 0,
    churn:   churnData[i]   ?? 0,
  }));

  return (
    <ResponsiveContainer width="100%" height={220}>
      <ComposedChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#7B8196" }} tickLine={false} axisLine={false} />
        <YAxis yAxisId="left"  tick={{ fontSize: 11, fill: "#7B8196" }} tickLine={false} axisLine={false} />
        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "#7B8196" }} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{
            background: "#181C25",
            border: "1px solid #252A36",
            borderRadius: 8,
            fontSize: 12,
          }}
          labelStyle={{ color: "#E8EAF0", marginBottom: 4 }}
        />
        <Legend
          iconType="square"
          iconSize={8}
          wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
        />
        <Bar yAxisId="left" dataKey="revenue" name="Revenue ($k)" fill="#6C63FF" radius={[4,4,0,0]} maxBarSize={24} />
        <Line yAxisId="right" type="monotone" dataKey="churn" name="Churn (%)" stroke="#FF6B6B" strokeWidth={2} dot={{ r: 3, fill: "#FF6B6B" }} />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
