import React from "react";
import { TripWeaveLogo } from "./TripWeaveLogo";

export interface NavTab<T extends string> {
  id: T;
  label: string;
  badge?: string;
  agentCheckStart?: boolean;
}

interface PageHeaderProps<T extends string> {
  subtitle?: string;
  tabs?: NavTab<T>[];
  activeTab?: T;
  onTabChange?: (tab: T) => void;
  rightSlot?: React.ReactNode;
}

export function PageHeader<T extends string>({
  subtitle,
  tabs = [],
  activeTab,
  onTabChange,
  rightSlot,
}: PageHeaderProps<T>) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <TripWeaveLogo subtitle={subtitle} />

        {tabs.length > 0 && onTabChange && (
          <nav aria-label="Primary" className="flex flex-wrap items-center gap-1 bg-slate-100/90 p-1 rounded-xl border border-slate-200/80">
            {tabs.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-agent-check={tab.agentCheckStart ? "start" : undefined}
                  onClick={() => onTabChange(tab.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition flex items-center gap-1.5 ${
                    active
                      ? "bg-white text-emerald-700 shadow-sm border border-slate-200/80"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                  {tab.badge && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-3">{rightSlot}</div>
      </div>
    </header>
  );
}
