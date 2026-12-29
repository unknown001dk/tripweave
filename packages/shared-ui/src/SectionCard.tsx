import React from "react";

interface SectionCardProps {
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  rightSlot?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

export const SectionCard: React.FC<SectionCardProps> = ({
  title,
  subtitle,
  icon,
  rightSlot,
  className = "",
  children,
}) => (
  <section className={`rounded-2xl border border-slate-200 bg-white shadow-sm p-5 sm:p-6 ${className}`}>
    {(title || rightSlot) && (
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          {title && (
            <h2 className="text-base sm:text-lg font-semibold text-slate-900 flex items-center gap-2">
              {icon}
              {title}
            </h2>
          )}
          {subtitle && <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{subtitle}</p>}
        </div>
        {rightSlot}
      </div>
    )}
    {children}
  </section>
);
