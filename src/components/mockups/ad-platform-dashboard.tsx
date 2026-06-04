"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { Card, MetricCard, StatusDot } from "@/components/ui";

const chartData = [
  { label: "Mon", spend: 120, clicks: 340 },
  { label: "Tue", spend: 145, clicks: 410 },
  { label: "Wed", spend: 132, clicks: 380 },
  { label: "Thu", spend: 168, clicks: 490 },
  { label: "Fri", spend: 155, clicks: 445 },
  { label: "Sat", spend: 142, clicks: 400 },
  { label: "Sun", spend: 178, clicks: 520 },
];

const campaigns = [
  { name: "Summer Energy Push", id: "CMP-2401", status: "active" as const, spend: "€4,218.50", clicks: "1,284", cpc: "€3.29" },
  { name: "Solar Lead Gen Q2", id: "CMP-2398", status: "active" as const, spend: "€2,891.00", clicks: "892", cpc: "€3.24" },
  { name: "Insurance Retarget", id: "CMP-2387", status: "pending" as const, spend: "€1,456.20", clicks: "421", cpc: "€3.46" },
  { name: "Broadband Switch", id: "CMP-2375", status: "inactive" as const, spend: "€892.40", clicks: "267", cpc: "€3.34" },
];

export function AdPlatformDashboard() {
  return (
    <Card className="overflow-hidden p-4 sm:p-6">
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        <MetricCard label="Campaigns" value="24" />
        <MetricCard label="Spend" value="€12,847" />
        <MetricCard label="Clicks" value="3,864" />
        <MetricCard label="CPC" value="€3.32" />
        <MetricCard label="Conversions" value="482" />
        <MetricCard label="CPA" value="€26.65" />
      </div>

      <div className="mb-4">
        <Card className="rounded-2xl p-4">
          <p className="mb-3 text-[12px] font-semibold">Spend & Clicks</p>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="adGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5B47FB" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#5B47FB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f2" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#71717a" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#71717a" }} axisLine={false} tickLine={false} />
                <Area type="monotone" dataKey="spend" stroke="#5B47FB" strokeWidth={2} fill="url(#adGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-[13px]">
          <thead>
            <tr className="border-b border-border text-[11px] font-medium uppercase tracking-wider text-muted">
              <th className="pb-3 pr-4 font-medium">Campaign</th>
              <th className="pb-3 pr-4 font-medium">Status</th>
              <th className="pb-3 pr-4 text-right font-medium">Spend</th>
              <th className="pb-3 pr-4 text-right font-medium">Clicks</th>
              <th className="pb-3 text-right font-medium">CPC</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c) => (
              <tr key={c.id} className="border-b border-border/50 transition-colors hover:bg-background">
                <td className="py-3 pr-4">
                  <p className="font-medium">{c.name}</p>
                  <p className="font-mono text-[11px] text-muted">{c.id}</p>
                </td>
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-1.5">
                    <StatusDot status={c.status} />
                    <span className="capitalize">{c.status}</span>
                  </div>
                </td>
                <td className="py-3 pr-4 text-right font-mono">{c.spend}</td>
                <td className="py-3 pr-4 text-right font-mono">{c.clicks}</td>
                <td className="py-3 text-right font-mono">{c.cpc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
