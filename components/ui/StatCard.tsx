"use client";

import { TrendingUp, TrendingDown } from "lucide-react";

interface Props {
  label: string;
  value: string | number;
  delta: string;
  positive?: boolean;
  accent: string;
  sparkData?: number[];
}

function Spark({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const w = 80, h = 28;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min || 1)) * h;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <polyline
        points={`0,${h} ${pts} ${w},${h}`}
        fill={color} fillOpacity="0.12" stroke="none"
      />
    </svg>
  );
}

export default function StatCard({ label, value, delta, positive = true, accent, sparkData }: Props) {
  return (
    <div
      className="bg-white dark:bg-[#181C25] border border-[#E2E5EE] dark:border-[#252A36] rounded-xl p-4"
      style={{ borderTop: `2px solid ${accent}` }}
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-[#7B8196] mb-2">
        {label}
      </p>
      <p className="text-2xl font-bold text-gray-900 dark:text-white leading-none">{value}</p>
      <div className="flex items-end justify-between mt-3">
        <span
          className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{ background: `${accent}22`, color: accent }}
        >
          {positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {delta}
        </span>
        {sparkData && <Spark data={sparkData} color={accent} />}
      </div>
    </div>
  );
}
