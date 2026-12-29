import React from "react";
import { Globe2, Lock, MapPin, Sparkles } from "lucide-react";
import { SectionCard, StatusBadge } from "../../../../packages/shared-ui/src/index";
import { DESTINATIONS } from "../../public/domain/destinations.js";

interface DestinationsPageProps {
  selectedDestination: string;
  onSelectDestination: (dest: string) => void;
}

export const DestinationsPage: React.FC<DestinationsPageProps> = ({
  selectedDestination,
  onSelectDestination,
}) => (
  <div className="space-y-8">
    <SectionCard
      title="South India Destinations"
      subtitle="Select a destination to pre-fill the Trip Planner and query all four independent partner agents."
      rightSlot={<StatusBadge label="Structured Demo Datasets" tone="amber" />}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {DESTINATIONS.map((dest) => {
          const selected = selectedDestination === dest.id;
          return (
            <div
              key={dest.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                selected
                  ? "border-emerald-500 bg-emerald-50/40 shadow-sm"
                  : "border-slate-200 bg-slate-50/50 hover:bg-white hover:border-cyan-400"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900">{dest.name}</h3>
                  <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600">
                    <MapPin className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-xs text-cyan-700 font-medium mt-0.5">{dest.tagline}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {dest.highlights.map((h) => (
                    <span key={h} className="text-[11px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-200/70 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  {dest.bestSeason} • <strong className="text-slate-700">~₹{dest.suggestedBudgetPerDayInr}/day</strong>
                </span>
                <button
                  type="button"
                  onClick={() => onSelectDestination(dest.id)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                >
                  Plan Here
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </SectionCard>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[
        {
          icon: Sparkles,
          title: "1. Natural-Language Intent",
          desc: "Travel Planner extracts destination, dates, travellers, and budget into structured parameters.",
        },
        {
          icon: Lock,
          title: "2. Explicit Visitor Consent",
          desc: "Before contacting any external agentic website, the runtime displays a consent card with origin and request preview.",
        },
        {
          icon: Globe2,
          title: "3. Cross-Website Execution",
          desc: "Partner networks run in your browser using your selected BYOK key—never exposing credentials or private chat history.",
        },
      ].map((step) => (
        <SectionCard key={step.title} className="h-full">
          <step.icon className="w-6 h-6 text-emerald-600 mb-3" />
          <h3 className="text-base font-semibold text-slate-900">{step.title}</h3>
          <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{step.desc}</p>
        </SectionCard>
      ))}
    </div>
  </div>
);
