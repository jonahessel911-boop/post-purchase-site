"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { ChevronDown } from "lucide-react";
import { Card, MetricCard } from "@/components/ui";

const chartData = [
  { label: "May 7", value: 42 },
  { label: "May 14", value: 58 },
  { label: "May 21", value: 51 },
  { label: "May 28", value: 72 },
  { label: "Jun 4", value: 68 },
  { label: "Jun 7", value: 84 },
];

const sparklines = {
  spend: [40, 52, 48, 61, 55, 72, 68, 84],
  revenue: [120, 135, 128, 148, 142, 165, 158, 182],
  requests: [820, 890, 860, 940, 910, 980, 960, 1020],
  conversion: [3.2, 3.4, 3.1, 3.6, 3.5, 3.8, 3.7, 4.1],
};

export function HeroDashboardMockup() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 rounded-[32px] bg-gradient-to-br from-accent/10 via-transparent to-accent/5 blur-2xl" />
      <Card className="relative overflow-hidden p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-success animate-pulse-dot" />
            <span className="text-[11px] font-medium text-muted">Live dashboard</span>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium text-muted"
          >
            May 7 – Jun 7, 2025
            <ChevronDown className="h-3 w-3" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          <MetricCard label="Spend" value="€12,847.32" sparkline={sparklines.spend} />
          <MetricCard label="Revenue" value="€48,291.00" sparkline={sparklines.revenue} accent />
          <MetricCard label="Matched Requests" value="1,284,392" sparkline={sparklines.requests} />
          <MetricCard label="Conversion Rate" value="4.12%" sparkline={sparklines.conversion} />
        </div>

        <div className="mt-3">
          <Card className="rounded-2xl p-3 sm:p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[12px] font-semibold">Matched Revenue</p>
              <span className="rounded-lg border border-border px-2 py-1 text-[10px] font-medium text-muted">
                Daily
              </span>
            </div>
            <div className="h-[140px] w-full sm:h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="heroGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#5B47FB" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#5B47FB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f2" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 10, fill: "#71717a" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: "#71717a" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `€${v}k`}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#5B47FB"
                    strokeWidth={2}
                    fill="url(#heroGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </Card>
    </div>
  );
}
