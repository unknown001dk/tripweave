import React, { useMemo, useState } from "react";
import { Leaf, MapPin, Star, UtensilsCrossed } from "lucide-react";
import { AgentAppMount, PageHeader, StatusBadge } from "../../../packages/shared-ui/src/index";
import { searchRestaurants } from "../public/domain/restaurants.js";
import type { RestaurantRecord } from "../../../packages/shared-types/src/index";

export default function App() {
  const [destination, setDestination] = useState<string>("Ooty");
  const [dietary, setDietary] = useState<string>("all");
  const [selected, setSelected] = useState<RestaurantRecord | null>(null);

  const restaurants: RestaurantRecord[] = useMemo(
    () => searchRestaurants({ destination: destination === "All" ? "" : destination, dietary }),
    [destination, dietary]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 text-slate-900">
      <PageHeader
        subtitle="Independent Restaurant Discovery Agent"
        rightSlot={
          <div className="flex items-center gap-3 text-xs">
            <StatusBadge label="Network: tripweave_restaurant" tone="emerald" />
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
                <h1 className="text-2xl font-bold text-slate-900">Dining & Local Cuisine</h1>
                <p className="text-sm text-slate-600">
                  Filter restaurants by destination, cuisine, and dietary preferences with indicative menu prices.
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
                <label className="block text-xs font-medium text-slate-600 mb-1">Dietary Preference</label>
                <select
                  value={dietary}
                  onChange={(e) => setDietary(e.target.value)}
                  className="w-full rounded-lg bg-slate-50 border border-slate-300 px-3 py-2 text-sm text-slate-900"
                >
                  <option value="all">All Dietary Options</option>
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Vegan">Vegan</option>
                  <option value="Jain">Jain</option>
                  <option value="Gluten-Free">Gluten-Free</option>
                  <option value="Non-Veg">Non-Veg</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {restaurants.map((rst) => (
              <div
                key={rst.id}
                onClick={() => setSelected(rst)}
                className={`cursor-pointer rounded-2xl border p-5 transition ${
                  selected?.id === rst.id
                    ? "border-emerald-500 bg-emerald-50/30 shadow-md shadow-emerald-100"
                    : "border-slate-200 bg-white hover:border-cyan-400 shadow-sm"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <UtensilsCrossed className="w-4 h-4 text-emerald-600" />
                      <h2 className="text-base font-semibold text-slate-900">{rst.name}</h2>
                      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                        <Star className="w-3 h-3 fill-emerald-500 text-emerald-500" /> {rst.rating}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-cyan-600" /> {rst.area}, {rst.destination} • {rst.cuisines.join(", ")}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-bold text-emerald-700">
                      ₹{rst.avgCostForTwoInr} for two
                    </div>
                    <div className="text-[11px] text-slate-500">Indicative • {rst.openingHours}</div>
                  </div>
                </div>
                <p className="text-sm text-slate-600 mt-3">{rst.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {rst.dietaryOptions.map((d) => (
                    <span key={d} className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <Leaf className="w-3 h-3" /> {d}
                    </span>
                  ))}
                </div>
                {selected?.id === rst.id && (
                  <div className="mt-4 pt-3 border-t border-slate-200 space-y-1.5">
                    <div className="text-xs font-semibold text-cyan-700">Sample Menu (Indicative Prices)</div>
                    {rst.menu.map((m) => (
                      <div key={m.item} className="flex justify-between text-xs text-slate-700">
                        <span>{m.item} <span className="text-slate-400">({m.dietary.join(", ")})</span></span>
                        <span className="text-emerald-700 font-semibold">₹{m.priceInr}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <AgentAppMount
            title="Ask TripWeave Restaurant Agent"
            greeting="I can recommend restaurants by destination, cuisine, and dietary preference, and share indicative menu prices."
          />
        </div>
      </main>
    </div>
  );
}
