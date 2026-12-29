import React from "react";
import { CheckCircle2 } from "lucide-react";
import { SectionCard, StatusBadge } from "../../../../packages/shared-ui/src/index";
import type { ConsolidatedItinerary } from "../../../../packages/shared-types/src/index";

interface ItineraryPageProps {
  itinerary: ConsolidatedItinerary | null;
  onGoToPlanner: () => void;
}

export const ItineraryPage: React.FC<ItineraryPageProps> = ({ itinerary, onGoToPlanner }) => (
  <SectionCard
    title="Consolidated Travel Itinerary"
    subtitle="Day-by-day schedule and indicative cost breakdown assembled from independent partner agent responses."
    icon={<CheckCircle2 className="w-5 h-5 text-emerald-600" />}
    rightSlot={<StatusBadge label="Indicative Prices & Demo Data" tone="amber" />}
  >
    {!itinerary ? (
      <div className="py-14 text-center space-y-3 border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
        <p className="text-sm text-slate-600">
          No consolidated itinerary has been generated yet in this session.
        </p>
        <button
          type="button"
          onClick={onGoToPlanner}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 text-white text-sm font-semibold shadow-sm"
        >
          Go to Trip Planner
        </button>
      </div>
    ) : (
      <div className="space-y-6">
        <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-emerald-900">
              {itinerary.destination} • {itinerary.durationDays} Days • {itinerary.travellers} Travellers
            </h3>
            <StatusBadge
              label={itinerary.costBreakdown.withinBudget ? "Within Budget" : "Over Target Budget"}
              tone={itinerary.costBreakdown.withinBudget ? "emerald" : "amber"}
            />
          </div>
          <p className="text-sm text-slate-700 mt-1.5">{itinerary.overview}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs text-slate-500">Hotel (Indicative)</div>
            <div className="text-lg font-bold text-slate-900 mt-0.5">
              ₹{itinerary.costBreakdown.accommodationInr.toLocaleString("en-IN")}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs text-slate-500">Transport (Indicative)</div>
            <div className="text-lg font-bold text-slate-900 mt-0.5">
              ₹{itinerary.costBreakdown.transportInr.toLocaleString("en-IN")}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs text-slate-500">Dining & Entry</div>
            <div className="text-lg font-bold text-slate-900 mt-0.5">
              ₹{(itinerary.costBreakdown.diningInr + itinerary.costBreakdown.attractionsInr).toLocaleString("en-IN")}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
            <div className="text-xs text-emerald-700 font-medium">Estimated Total</div>
            <div className="text-lg font-extrabold text-emerald-800 mt-0.5">
              ₹{itinerary.costBreakdown.estimatedTotalInr.toLocaleString("en-IN")}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {itinerary.days.map((d) => (
            <div key={d.day} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="text-sm font-bold text-cyan-700">Day {d.day}: {d.title}</div>
              <p className="text-slate-700"><strong>Morning:</strong> {d.morning}</p>
              <p className="text-slate-700"><strong>Afternoon:</strong> {d.afternoon}</p>
              <p className="text-slate-700"><strong>Evening:</strong> {d.evening}</p>
            </div>
          ))}
        </div>
      </div>
    )}
  </SectionCard>
);
