"use client";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface ChartProps {
  data: Record<string, unknown>[];
  className?: string;
}

const chartColors = {
  primary: "#6C63FF",
  secondary: "#00C9A7",
  tertiary: "#F59E0B",
  grid: "#E2E8F0",
  text: "#64748B",
};

const commonAxisProps = {
  tick: { fontSize: 12, fill: chartColors.text },
  tickLine: false,
  axisLine: false,
};

export function RevenueChart({ data, className }: ChartProps) {
  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={chartColors.primary} stopOpacity={0.15} />
              <stop offset="95%" stopColor={chartColors.primary} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
          <XAxis dataKey="date" {...commonAxisProps} />
          <YAxis {...commonAxisProps} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #E2E8F0",
              borderRadius: "8px",
              fontSize: "13px",
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
            }}
          />
          <Area
            type="monotone"
            dataKey="amount"
            stroke={chartColors.primary}
            strokeWidth={2}
            fill="url(#revenueGradient)"
            name="Revenue"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ScanChart({ data, className }: ChartProps) {
  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
          <XAxis dataKey="date" {...commonAxisProps} />
          <YAxis {...commonAxisProps} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #E2E8F0",
              borderRadius: "8px",
              fontSize: "13px",
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
            }}
          />
          <Bar
            dataKey="count"
            fill={chartColors.secondary}
            radius={[4, 4, 0, 0]}
            name="Scans"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// Simple Charts wrapper used by the overview page
export function Charts({ type, data, className }: { type: 'bar' | 'line'; data?: Record<string, unknown>[]; className?: string }) {
  const sampleData = data || [
    { date: 'Mon', count: 12, amount: 2400 },
    { date: 'Tue', count: 19, amount: 3200 },
    { date: 'Wed', count: 15, amount: 2800 },
    { date: 'Thu', count: 22, amount: 4100 },
    { date: 'Fri', count: 18, amount: 3500 },
    { date: 'Sat', count: 25, amount: 4800 },
    { date: 'Sun', count: 20, amount: 3900 },
  ];
  if (type === 'bar') return <ScanChart data={sampleData} className={className} />;
  return <RevenueChart data={sampleData} className={className} />;
}

export function UserGrowthChart({ data, className }: ChartProps) {
  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
          <XAxis dataKey="date" {...commonAxisProps} />
          <YAxis {...commonAxisProps} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #E2E8F0",
              borderRadius: "8px",
              fontSize: "13px",
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
          />
          <Line
            type="monotone"
            dataKey="customers"
            stroke={chartColors.primary}
            strokeWidth={2}
            dot={false}
            name="Customers"
          />
          <Line
            type="monotone"
            dataKey="gymOwners"
            stroke={chartColors.secondary}
            strokeWidth={2}
            dot={false}
            name="Gym Owners"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
