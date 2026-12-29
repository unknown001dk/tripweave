import React from "react";

interface LogoProps {
  subtitle?: string;
  size?: "sm" | "md" | "lg";
}

export const TripWeaveLogo: React.FC<LogoProps> = ({ subtitle = "Open Agentic Travel Network", size = "md" }) => {
  const iconSize = size === "lg" ? 40 : size === "sm" ? 28 : 34;
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className="relative flex items-center justify-center rounded-xl bg-gradient-to-br from-emerald-50 via-cyan-50 to-white border border-emerald-200 shadow-sm"
        style={{ width: iconSize, height: iconSize }}
      >
        <svg viewBox="0 0 36 36" fill="none" className="w-6 h-6">
          <circle cx="9" cy="18" r="3.2" className="fill-emerald-600" />
          <circle cx="27" cy="10" r="3.2" className="fill-cyan-600" />
          <circle cx="27" cy="26" r="3.2" className="fill-emerald-500" />
          <path
            d="M12 16.8L24 11.2M12 19.2L24 24.8M27 13.5V22.5"
            stroke="url(#tw-grad)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="tw-grad" x1="9" y1="10" x2="27" y2="26" gradientUnits="userSpaceOnUse">
              <stop stopColor="#059669" />
              <stop offset="1" stopColor="#0891b2" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className="font-bold tracking-tight text-slate-900 text-lg">
            Trip<span className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">Weave</span>
          </span>
          <span className="text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
            OAW v0.3
          </span>
        </div>
        {subtitle && <p className="text-xs text-slate-500 leading-none mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
};
