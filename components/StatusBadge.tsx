"use client";

import { cn } from "@/lib/utils";

type BadgeVariant = "success" | "warning" | "danger" | "info" | "muted" | "primary";

interface StatusBadgeProps {
  status: string;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  warning: "bg-amber-50 text-amber-700 border-amber-200",
  danger: "bg-red-50 text-red-700 border-red-200",
  info: "bg-blue-50 text-blue-700 border-blue-200",
  muted: "bg-gray-50 text-gray-600 border-gray-200",
  primary: "bg-primary-50 text-primary-700 border-primary-200",
};

const autoVariant: Record<string, BadgeVariant> = {
  active: "success",
  approved: "success",
  completed: "success",
  success: "success",
  verified: "success",
  pending: "warning",
  pending_review: "warning",
  processing: "info",
  suspended: "danger",
  rejected: "danger",
  failed: "danger",
  inactive: "muted",
  not_submitted: "muted",
  credit: "success",
  debit: "danger",
};

function formatStatusLabel(status: string): string {
  return status
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function StatusBadge({ status, variant, className }: StatusBadgeProps) {
  const resolvedVariant = variant || autoVariant[status] || "muted";

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variantStyles[resolvedVariant],
        className
      )}
    >
      {formatStatusLabel(status)}
    </span>
  );
}
