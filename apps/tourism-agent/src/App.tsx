import React, { useMemo, useState } from "react";
import { Clock, Compass, MapPin, Sparkles, Ticket } from "lucide-react";
import { AgentAppMount, PageHeader, StatusBadge } from "../../../packages/shared-ui/src/index";
import { searchAttractions } from "../public/domain/tourism.js";
import type { AttractionRecord } from "../../../packages/shared-types/src/index";

export default function App() {
  const [destination, setDestination] = useState<string>("Ooty");
  const [category, setCategory] = useState<string>("all");

  const attractions: AttractionRecord[] = useMemo(
    () => searchAttractions({ destination: destination === "All" ? "" : destination, category }),
    [destination, category]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 text-slate-900">
      <PageHeader
        subtitle="Independent Tourism & Experiences Agent"
        rightSlot={
          <div className="flex items-center gap-3 text-xs">
            <StatusBadge label="Network: tripweave_tourism" tone="emerald" />
            <a href="./agent-manifest.json" className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono transition">
              agent-manifest.json
            </a>
          </div>
        }
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Attractions & Sightseeing</h1>
                <p className="text-sm text-slate-600">
                  Discover curated landmarks, opening hours, entry fees, and area-grouped schedules.
                </p>
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-800 font-medium shrink-0">
                Static Demo Data
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Destination</label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full rounded-lg bg-slate-50 border border-slate-300 px-3 py-2 text-sm text-slate-900"
                >
                  {["All", "Ooty", "Kodaikanal", "Coimbatore", "Chennai", "Bengaluru"].map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg bg-slate-50 border border-slate-300 px-3 py-2 text-sm text-slate-900"
                >
                  <option value="all">All Categories</option>
                  <option value="Nature">Nature</option>
                  <option value="Viewpoint">Viewpoint</option>
                  <option value="Heritage">Heritage</option>
                  <option value="Cultural">Cultural</option>
                  <option value="Adventure">Adventure</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {attractions.map((att) => (
              <div
                key={att.id}
                className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 hover:border-emerald-400 transition"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Compass className="w-4 h-4 text-emerald-600" />
                      <h2 className="text-base font-semibold text-slate-900">{att.name}</h2>
                      <span className="text-[11px] px-2 py-0.5 rounded bg-cyan-50 text-cyan-700 border border-cyan-200 font-medium">
                        {att.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-cyan-600" /> {att.area}, {att.destination} • Best: {att.bestTime}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-emerald-700 flex items-center justify-end gap-1">
                      <Ticket className="w-3.5 h-3.5" />
                      {att.entryFeeInr === 0 ? "Free Entry" : `₹${att.entryFeeInr} / person`}
                    </div>
                    <div className="text-[11px] text-slate-500 flex items-center justify-end gap-1 mt-0.5">
                      <Clock className="w-3 h-3" /> {att.durationHours}h • {att.openingHours}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-600 mt-3">{att.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {att.highlights.map((h) => (
                    <span key={h} className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                      <Sparkles className="w-3 h-3 text-emerald-600" /> {h}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <AgentAppMount
            title="Ask TripWeave Tourism Agent"
            greeting="I can discover sightseeing attractions, share opening hours and entry fees, and organize area-based sightseeing schedules."
          />
        </div>
      </main>
    </div>
  );
}
