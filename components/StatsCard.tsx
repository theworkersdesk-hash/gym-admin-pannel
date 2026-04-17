"use client";

import { cn } from "@/lib/utils";

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color?: string;
  className?: string;
}

const colorMap: Record<string, { iconBg: string; iconColor: string }> = {
  primary: { iconBg: "bg-indigo-50", iconColor: "text-indigo-500" },
  secondary: { iconBg: "bg-emerald-50", iconColor: "text-emerald-500" },
  blue: { iconBg: "bg-blue-50", iconColor: "text-blue-500" },
  amber: { iconBg: "bg-amber-50", iconColor: "text-amber-500" },
  green: { iconBg: "bg-green-50", iconColor: "text-green-500" },
  red: { iconBg: "bg-red-50", iconColor: "text-red-500" },
};

export default function StatsCard({
  label,
  value,
  icon,
  color = "primary",
  className,
}: StatsCardProps) {
  const colors = colorMap[color] || colorMap.primary;

  return (
    <div className={cn("bg-white rounded-2xl p-6 border border-gray-100", className)}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={cn("p-3 rounded-xl", colors.iconBg)}>
          <div className={colors.iconColor}>{icon}</div>
        </div>
      </div>
    </div>
  );
}
