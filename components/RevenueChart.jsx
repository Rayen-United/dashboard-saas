"use client";

import { useEffect, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const DATA = [
  { name: "Jan", revenue: 40000 },
  { name: "Feb", revenue: 52000 },
  { name: "Mar", revenue: 61000 },
  { name: "Apr", revenue: 73000 },
  { name: "May", revenue: 82000 },
  { name: "Jun", revenue: 91000 },
  { name: "Jul", revenue: 110000 },
];

export default function RevenueChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="h-[250px] w-full min-w-0 rounded-lg border border-white/[0.04] bg-black/20"
        aria-hidden
      />
    );
  }

  return (
    <div className="h-[250px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={DATA}
          margin={{ top: 10, right: 4, left: 0, bottom: 6 }}
        >
          <defs>
            <linearGradient id="revenueLineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="45%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#c4b5fd" />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="4 6"
            stroke="rgba(255,255,255,0.06)"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{
              fill: "#71717a",
              fontSize: 11,
              fontWeight: 500,
            }}
            dy={8}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#52525b", fontSize: 11 }}
            tickFormatter={(v) => `${Math.round(v / 1000)}k`}
            width={40}
          />
          <Tooltip
            cursor={{ stroke: "rgba(139, 92, 246, 0.25)", strokeWidth: 1 }}
            formatter={(value) => [`$${Number(value).toLocaleString()}`, "Revenue"]}
            labelFormatter={(label) => `${label}`}
            contentStyle={{
              backgroundColor: "rgba(12, 12, 14, 0.96)",
              border: "1px solid rgba(63, 63, 70, 0.55)",
              borderRadius: "12px",
              padding: "10px 12px",
              boxShadow: "0 18px 45px -28px rgba(139, 92, 246, 0.35)",
            }}
            labelStyle={{ color: "#a1a1aa", fontSize: "11px", marginBottom: "4px" }}
            itemStyle={{ color: "#fafafa", fontSize: "13px", fontWeight: 600 }}
          />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="url(#revenueLineGradient)"
            strokeWidth={2.5}
            dot={false}
            activeDot={false}
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
