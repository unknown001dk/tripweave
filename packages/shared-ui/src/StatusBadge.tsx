import React from "react";

export type BadgeTone = "emerald" | "cyan" | "amber" | "rose" | "slate";

interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  emerald: "bg-emerald-50 border-emerald-200 text-emerald-700",
  cyan: "bg-cyan-50 border-cyan-200 text-cyan-700",
  amber: "bg-amber-50 border-amber-200 text-amber-800",
  rose: "bg-rose-50 border-rose-200 text-rose-700",
  slate: "bg-slate-100 border-slate-200 text-slate-600",
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ label, tone = "slate" }) => (
  <span className={`inline-flex items-center text-[11px] px-2.5 py-0.5 rounded-full border font-medium ${TONE_CLASSES[tone]}`}>
    {label}
  </span>
);
