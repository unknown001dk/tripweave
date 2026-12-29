import React, { useState } from "react";
import {
  Activity,
  ArrowRight,
  Calendar,
  CheckCircle2,
  IndianRupee,
  MapPin,
  Search,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { AgentAppMount, SectionCard, StatusBadge } from "../../../../packages/shared-ui/src/index";
import { DESTINATIONS } from "../../public/domain/destinations.js";
import type { AgentActivityEvent, ConsolidatedItinerary, TripRequest } from "../../../../packages/shared-types/src/index";

const PREF_OPTIONS = ["Nature & Views", "Heritage", "Vegetarian", "Budget-Friendly", "Scenic Train", "Family"];

const DEMO_PROMPTS = [
  {
    label: "3-Day Ooty Trip (₹18,000)",
    prompt: "Plan a 3-day trip to Ooty from Coimbatore for two people starting January 15, 2027, with a total budget of ₹18,000.",
  },
  {
    label: "2-Day Kodaikanal Veg Trip",
    prompt: "Plan a 2-day vegetarian trip to Kodaikanal from Chennai for two people with a total budget of ₹14,000.",
  },
  {
    label: "Weekend Bengaluru Heritage",
    prompt: "Plan a 2-day heritage and food trip to Bengaluru from Chennai for two people with a budget of ₹15,000.",
  },
];

interface PlannerPageProps {
  heroQuery: string;
  onHeroQueryChange: (val: string) => void;
  onHeroSubmit: (query: string) => void;
  tripRequest: TripRequest;
  onTripRequestChange: (updater: (prev: TripRequest) => TripRequest) => void;
  onSendPlan: () => void;
  activities: AgentActivityEvent[];
  onActivity: (ev: AgentActivityEvent) => void;
  itinerary: ConsolidatedItinerary | null;
  onOpenItinerary: () => void;
}

export const PlannerPage: React.FC<PlannerPageProps> = ({
  heroQuery,
  onHeroQueryChange,
  onHeroSubmit,
  tripRequest,
  onTripRequestChange,
  onSendPlan,
  activities,
  onActivity,
  itinerary,
  onOpenItinerary,
}) => {
  const [rightTab, setRightTab] = useState<"itinerary" | "activity">("itinerary");
  const [showFilters, setShowFilters] = useState(false);

  const togglePref = (pref: string) => {
    onTripRequestChange((prev) => ({
      ...prev,
      preferences: prev.preferences.includes(pref)
        ? prev.preferences.filter((p) => p !== pref)
        : [...prev.preferences, pref],
    }));
  };

  return (
    <div className="space-y-6">
      {/* Sleek Hero Search Bar */}
      <section className="rounded-3xl border border-slate-200/80 bg-gradient-to-br from-emerald-50/70 via-white to-cyan-50/50 px-6 py-8 sm:py-10 shadow-sm">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Your Journey.{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">
              Powered by Connected Intelligence.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            Discover a new way to travel. Independent AI agents collaborate across websites to plan your entire journey.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (heroQuery.trim()) onHeroSubmit(heroQuery.trim());
            }}
            className="mt-4 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-md shadow-slate-200/50 flex flex-col sm:flex-row gap-2 focus-within:border-emerald-400 focus-within:ring-4 focus-within:ring-emerald-500/10 transition"
          >
            <div className="flex items-center gap-2.5 px-3 flex-1">
              <Search className="w-4 h-4 text-emerald-600 shrink-0" />
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => onHeroQueryChange(e.target.value)}
                placeholder="Plan a 3-day trip to Ooty for two people..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none py-2"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-semibold text-sm transition shrink-0"
            >
              Plan My Trip <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* One-click Demo Prompts */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs">
            <span className="text-slate-500 font-medium">Try a demo:</span>
            {DEMO_PROMPTS.map((demo) => (
              <button
                key={demo.label}
                type="button"
                onClick={() => {
                  onHeroQueryChange(demo.prompt);
                  onHeroSubmit(demo.prompt);
                }}
                className="px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-emerald-400 text-slate-700 hover:text-emerald-700 font-medium transition shadow-sm"
              >
                {demo.label}
              </button>
            ))}
          </div>

          {/* Compact Trip Summary Strip + Toggleable Parameters */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" /> {tripRequest.destination}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 font-medium">
              <Calendar className="w-3.5 h-3.5 text-cyan-600" /> {tripRequest.days} Days ({tripRequest.startDate})
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 font-medium">
              <Users className="w-3.5 h-3.5 text-emerald-600" /> {tripRequest.travellers} Travellers
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 font-medium">
              <IndianRupee className="w-3.5 h-3.5 text-cyan-600" /> ₹{tripRequest.budgetInr.toLocaleString("en-IN")}
            </span>
            <button
              type="button"
              onClick={() => setShowFilters((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white hover:bg-slate-800 font-medium transition"
            >
              <SlidersHorizontal className="w-3 h-3" /> {showFilters ? "Hide Filters" : "Edit Trip"}
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="max-w-4xl mx-auto mt-5 pt-5 border-t border-slate-200/80 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Destination</label>
                <select
                  value={tripRequest.destination}
                  onChange={(e) => onTripRequestChange((p) => ({ ...p, destination: e.target.value }))}
                  className="w-full rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.id}>{d.id}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Start Date</label>
                <input
                  type="date"
                  value={tripRequest.startDate}
                  onChange={(e) => onTripRequestChange((p) => ({ ...p, startDate: e.target.value }))}
                  className="w-full rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Days</label>
                <input
                  type="number"
                  min={1}
                  max={14}
                  value={tripRequest.days}
                  onChange={(e) => onTripRequestChange((p) => ({ ...p, days: Number(e.target.value) }))}
                  className="w-full rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Travellers</label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={tripRequest.travellers}
                  onChange={(e) => onTripRequestChange((p) => ({ ...p, travellers: Number(e.target.value) }))}
                  className="w-full rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Budget (INR)</label>
                <input
                  type="number"
                  min={2000}
                  step={500}
                  value={tripRequest.budgetInr}
                  onChange={(e) => onTripRequestChange((p) => ({ ...p, budgetInr: Number(e.target.value) }))}
                  className="w-full rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {PREF_OPTIONS.map((pref) => (
                  <button
                    key={pref}
                    type="button"
                    onClick={() => togglePref(pref)}
                    className={`text-xs px-2.5 py-1 rounded-full border transition ${
                      tripRequest.preferences.includes(pref)
                        ? "bg-emerald-50 border-emerald-400 text-emerald-700 font-medium"
                        : "bg-white border-slate-300 text-slate-600"
                    }`}
                  >
                    {pref}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onSendPlan}
                className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
              >
                Apply & Ask Planner
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <AgentAppMount
            title="TripWeave Travel Planner"
            subtitle="Coordinates Hotel, Transport, Tourism, and Restaurant agentic websites with your consent"
            greeting="I coordinate with independent Hotel, Transport, Tourism, and Restaurant agentic websites (with your consent) to build your itinerary."
            onActivity={onActivity}
          />
        </div>

        <div className="lg:col-span-5">
          <SectionCard className="p-0 overflow-hidden">
            <div className="flex border-b border-slate-200 bg-slate-50/70 px-4 pt-3 gap-2">
              <button
                type="button"
                onClick={() => setRightTab("itinerary")}
                className={`pb-2.5 px-3 text-xs sm:text-sm font-semibold border-b-2 transition flex items-center gap-1.5 ${
                  rightTab === "itinerary"
                    ? "border-emerald-600 text-emerald-700"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                Itinerary
                {itinerary && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                    Ready
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setRightTab("activity")}
                className={`pb-2.5 px-3 text-xs sm:text-sm font-semibold border-b-2 transition flex items-center gap-1.5 ${
                  rightTab === "activity"
                    ? "border-cyan-600 text-cyan-700"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <Activity className="w-4 h-4" />
                Live Activity
                {activities.length > 0 && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-cyan-100 text-cyan-700">
                    {activities.length}
                  </span>
                )}
              </button>
            </div>

            <div className="p-5">
              {rightTab === "itinerary" ? (
                !itinerary ? (
                  <div className="py-10 text-center space-y-2">
                    <p className="text-sm font-medium text-slate-700">No itinerary generated yet</p>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      Send a trip request in the assistant chat and approve partner consent cards to view your consolidated itinerary.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-bold text-emerald-900">
                          {itinerary.destination} • {itinerary.durationDays} Days • {itinerary.travellers} Travellers
                        </div>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2">{itinerary.overview}</p>
                      </div>
                      <StatusBadge label="Demo Data" tone="amber" />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 text-xs">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="text-slate-500">Hotel (Ind.)</div>
                        <div className="text-sm font-bold text-slate-900">₹{itinerary.costBreakdown.accommodationInr.toLocaleString("en-IN")}</div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="text-slate-500">Transport (Ind.)</div>
                        <div className="text-sm font-bold text-slate-900">₹{itinerary.costBreakdown.transportInr.toLocaleString("en-IN")}</div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="text-slate-500">Dining & Entry</div>
                        <div className="text-sm font-bold text-slate-900">
                          ₹{(itinerary.costBreakdown.diningInr + itinerary.costBreakdown.attractionsInr).toLocaleString("en-IN")}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <div className="text-emerald-700 font-medium">Est. Total</div>
                        <div className="text-sm font-extrabold text-emerald-800">₹{itinerary.costBreakdown.estimatedTotalInr.toLocaleString("en-IN")}</div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onOpenItinerary}
                      className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
                    >
                      View Full Day-by-Day Itinerary
                    </button>
                  </div>
                )
              ) : activities.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="text-sm font-medium text-slate-700">Waiting for runtime events</p>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">
                    Real <code className="text-cyan-700">TraceBus</code> events (agent calls, consent approvals, partner responses) will stream here live.
                  </p>
                </div>
              ) : (
                <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
                  {activities.map((ev) => (
                    <div key={ev.id} className="text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-2">
                      <div>
                        <span className="font-semibold text-emerald-700">{ev.source}</span>{" "}
                        <span className="text-slate-700">{ev.message}</span>
                        {ev.detail && <div className="text-[11px] text-slate-500 mt-0.5 truncate max-w-xs">{ev.detail}</div>}
                      </div>
                      <span className="text-[10px] text-slate-400 shrink-0">{ev.timestamp}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </SectionCard>
        </div>
      </div>
      {/* Hackathon BYOK & Model Guide */}
      <SectionCard
        title="Quick Setup & Hackathon Notes"
        subtitle="Built for the Cognizant Open Agentic Web Challenge (MVP using static demo datasets — no live bookings or payments)."
        rightSlot={<StatusBadge label="BYOK • 90s Limit" tone="cyan" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="font-semibold text-slate-900">1. Connect Your Own LLM (BYOK)</div>
            <p className="text-slate-600 leading-relaxed">
              Expand <strong>AI model settings</strong> inside the chat below, select your provider (Otari, OpenRouter, OpenAI, Google AI Studio, or Sarvam AI), paste your API key, and click <strong>Save and start</strong>. Your key stays in your browser only.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-1.5">
            <div className="font-semibold text-emerald-900">2. Recommended Models (Fast, &lt;90s)</div>
            <ul className="text-emerald-800 space-y-1 list-disc list-inside">
              <li><code className="font-mono">sarvam-105b-conversations</code> (Sarvam AI)</li>
              <li><code className="font-mono">openai/gpt-4o-mini</code> (OpenAI / OpenRouter)</li>
              <li><code className="font-mono">google/gemini-2.5-flash</code> (OpenRouter)</li>
            </ul>
          </div>
          <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1.5">
            <div className="font-semibold text-amber-900">3. Models That May Fail or Time Out</div>
            <ul className="text-amber-800 space-y-1 list-disc list-inside">
              <li>OpenRouter <code className="font-mono">:free</code> models (HTTP 429 or slow &gt;90s)</li>
              <li><code className="font-mono">sarvam-105b</code> (reasoning-only, no tool calls)</li>
              <li><code className="font-mono">gemini-3.8-flash</code> / <code className="font-mono">flash-latest</code> (HTTP 503 peaks)</li>
            </ul>
          </div>
        </div>
      </SectionCard>
    </div>
  );
};
