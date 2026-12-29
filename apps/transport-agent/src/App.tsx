import React, { useMemo, useState } from "react";
import { Bus, Car, Clock, IndianRupee, Train } from "lucide-react";
import { AgentAppMount, PageHeader, StatusBadge } from "../../../packages/shared-ui/src/index";
import { compareTransportOptions, searchTransport } from "../public/domain/transport.js";
import type { TransportOption } from "../../../packages/shared-types/src/index";

export default function App() {
  const [destination, setDestination] = useState<string>("Ooty");
  const [category, setCategory] = useState<string>("all");
  const [selectedIds, setSelectedIds] = useState<string[]>(["trn-ooty-1", "car-ooty-1"]);

  const options: TransportOption[] = useMemo(
    () => searchTransport({ destination: destination === "All" ? "" : destination, category }),
    [destination, category]
  );

  const comparison = useMemo(() => compareTransportOptions(selectedIds), [selectedIds]);

  const toggleCompare = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev.slice(-2), id]
    );
  };

  const CategoryIcon = (cat: string) => {
    if (cat === "train") return <Train className="w-4 h-4 text-cyan-600" />;
    if (cat === "car") return <Car className="w-4 h-4 text-emerald-600" />;
    return <Bus className="w-4 h-4 text-amber-600" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/40 text-slate-900">
      <PageHeader
        subtitle="Independent Transport Agentic Website"
        rightSlot={
          <div className="flex items-center gap-3 text-xs">
            <StatusBadge label="Network: tripweave_transport" tone="cyan" />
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
                <h1 className="text-2xl font-bold text-slate-900">Bus, Train & Car Routes</h1>
                <p className="text-sm text-slate-600">
                  Compare schedules, durations, and indicative fares across South India corridors.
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
                <label className="block text-xs font-medium text-slate-600 mb-1">Mode</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg bg-slate-50 border border-slate-300 px-3 py-2 text-sm text-slate-900"
                >
                  <option value="all">All (Bus, Train, Car)</option>
                  <option value="train">Train</option>
                  <option value="bus">Bus</option>
                  <option value="car">Private Car / Cab</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {options.map((opt) => (
              <div
                key={opt.id}
                className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 hover:border-cyan-400 transition"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      {CategoryIcon(opt.category)}
                      <h2 className="text-base font-semibold text-slate-900">{opt.name}</h2>
                      <span className="text-[11px] uppercase px-2 py-0.5 rounded bg-cyan-50 text-cyan-700 border border-cyan-200 font-medium">
                        {opt.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {opt.operator} • {opt.origin} → {opt.destination} ({opt.comfortClass})
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-emerald-700 flex items-center justify-end gap-0.5">
                      <IndianRupee className="w-4 h-4" />
                      {opt.indicativePriceInr.toLocaleString("en-IN")}
                    </div>
                    <div className="text-[11px] text-slate-500">{opt.dataProvenance}</div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-cyan-600" />
                    Departs {opt.departureTime} • {opt.durationHours}h • {opt.frequency}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleCompare(opt.id)}
                    className={`px-3 py-1 rounded-lg border text-xs font-medium transition ${
                      selectedIds.includes(opt.id)
                        ? "bg-emerald-50 border-emerald-400 text-emerald-700"
                        : "bg-slate-50 border-slate-300 text-slate-700 hover:border-cyan-500"
                    }`}
                  >
                    {selectedIds.includes(opt.id) ? "Selected to Compare" : "Compare"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {comparison.options.length > 0 && (
            <div className="rounded-2xl border border-emerald-200 bg-white shadow-sm p-5">
              <h3 className="text-sm font-semibold text-emerald-800 mb-3">Side-by-Side Comparison</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-slate-500">Cheapest Selected</div>
                  <div className="text-slate-900 font-semibold mt-1">{comparison.cheapest?.name}</div>
                  <div className="text-emerald-700 font-medium">₹{comparison.cheapest?.indicativePriceInr.toLocaleString("en-IN")} (Indicative)</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-slate-500">Fastest Selected</div>
                  <div className="text-slate-900 font-semibold mt-1">{comparison.fastest?.name}</div>
                  <div className="text-cyan-700 font-medium">{comparison.fastest?.durationHours} hours</div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <AgentAppMount
            title="Ask TripWeave Transport Agent"
            greeting="I can search bus, train, and private car routes and compare travel times and indicative prices."
          />
        </div>
      </main>
    </div>
  );
}
