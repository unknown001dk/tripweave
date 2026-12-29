import React, { useCallback, useEffect, useState } from "react";
import { PageHeader, sendPromptToAgent } from "../../../packages/shared-ui/src/index";
import type { NavTab } from "../../../packages/shared-ui/src/index";
import type {
  AgentActivityEvent,
  ConsolidatedItinerary,
  TripRequest,
} from "../../../packages/shared-types/src/index";
import { PARTNER_DIRECTORY } from "./data/partners";
import { DestinationsPage } from "./pages/HomePage";
import { PlannerPage } from "./pages/PlannerPage";
import { EcosystemPage } from "./pages/EcosystemPage";
import { ItineraryPage } from "./pages/ItineraryPage";

type PageId = "planner" | "destinations" | "ecosystem" | "itinerary";

declare global {
  var __tripweavePlannerPage:
    | {
        getPreferences: () => {
          tripRequest: TripRequest;
          partners: { name: string; pageUrl: string; networkUrl: string }[];
          hasItinerary: boolean;
        };
        setTripRequest: (req: Partial<TripRequest>) => TripRequest;
        publishItinerary: (itinerary: ConsolidatedItinerary) => ConsolidatedItinerary;
      }
    | undefined;
}

function initialPageFromLocation(): PageId {
  const p = window.location.pathname.replace(/\/+$/, "");
  if (p === "/destinations") return "destinations";
  if (p === "/ecosystem") return "ecosystem";
  if (p === "/itinerary") return "itinerary";
  return "planner";
}

const ROUTE_PATHS: Record<PageId, string> = {
  planner: "/",
  destinations: "/destinations",
  ecosystem: "/ecosystem",
  itinerary: "/itinerary",
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(initialPageFromLocation);
  const [heroQuery, setHeroQuery] = useState(
    "Plan a 3-day trip to Ooty from Coimbatore for two people starting January 15, 2027, with a total budget of ₹18,000."
  );
  const [tripRequest, setTripRequest] = useState<TripRequest>({
    destination: "Ooty",
    origin: "Coimbatore",
    startDate: "2027-01-15",
    endDate: "2027-01-18",
    days: 3,
    travellers: 2,
    budgetInr: 18000,
    preferences: ["Nature & Views", "Vegetarian"],
  });
  const [activities, setActivities] = useState<AgentActivityEvent[]>([]);
  const [itinerary, setItinerary] = useState<ConsolidatedItinerary | null>(null);
  const [partnerStatus, setPartnerStatus] = useState<Record<string, "idle" | "consent" | "responded" | "declined">>({
    "TripWeave Hotel Agent": "idle",
    "TripWeave Transport Agent": "idle",
    "TripWeave Tourism Agent": "idle",
    "TripWeave Restaurant Agent": "idle",
  });

  const navigate = useCallback((page: PageId) => {
    setActivePage(page);
    try {
      history.pushState({ page }, "", ROUTE_PATHS[page]);
    } catch {}
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const onPop = () => setActivePage(initialPageFromLocation());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const handleActivity = useCallback((ev: AgentActivityEvent) => {
    setActivities((prev) => [ev, ...prev].slice(0, 50));
    if (ev.target && ev.target in partnerStatus) {
      if (ev.phase === "consent_requested") {
        setPartnerStatus((p) => ({ ...p, [ev.target!]: "consent" }));
      } else if (ev.phase === "consent_granted" || ev.phase === "partner_responded") {
        setPartnerStatus((p) => ({ ...p, [ev.target!]: "responded" }));
      } else if (ev.phase === "consent_declined") {
        setPartnerStatus((p) => ({ ...p, [ev.target!]: "declined" }));
      }
    }
  }, [partnerStatus]);

  useEffect(() => {
    globalThis.__tripweavePlannerPage = {
      getPreferences: () => ({
        tripRequest,
        partners: PARTNER_DIRECTORY.map((p) => ({
          name: p.name,
          pageUrl: p.origin,
          networkUrl: p.networkUrl,
        })),
        hasItinerary: Boolean(itinerary),
      }),
      setTripRequest: (partial) => {
        const updated = { ...tripRequest, ...partial };
        setTripRequest(updated);
        return updated;
      },
      publishItinerary: (next) => {
        setItinerary(next);
        handleActivity({
          id: `${Date.now()}-itin`,
          timestamp: new Date().toLocaleTimeString(),
          source: "Travel Planner",
          phase: "itinerary_generated",
          message: `Generated ${next.durationDays}-day consolidated itinerary for ${next.destination}`,
        });
        return next;
      },
    };
    return () => {
      delete globalThis.__tripweavePlannerPage;
    };
  }, [tripRequest, itinerary, handleActivity]);

  const handleDashboardPlan = () => {
    const prompt = `Plan a ${tripRequest.days}-day trip to ${tripRequest.destination} from ${tripRequest.origin || "Coimbatore"} (${tripRequest.startDate} to ${tripRequest.endDate}) for ${tripRequest.travellers} travellers within a budget of ₹${tripRequest.budgetInr}. Preferences: ${tripRequest.preferences.join(", ") || "balanced"}.`;
    sendPromptToAgent(prompt);
  };

  const tabs: NavTab<PageId>[] = [
    { id: "planner", label: "Planner" },
    { id: "destinations", label: "Destinations" },
    { id: "ecosystem", label: "Ecosystem", badge: "4" },
    { id: "itinerary", label: "Itinerary", badge: itinerary ? "Ready" : undefined },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70 text-slate-900">
      <PageHeader
        tabs={tabs}
        activeTab={activePage}
        onTabChange={navigate}
        rightSlot={
          <a
            href="./agent-manifest.json"
            className="hidden sm:inline-block px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono transition"
          >
            agent-manifest.json
          </a>
        }
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className={activePage === "planner" ? "block" : "hidden"}>
          <PlannerPage
            heroQuery={heroQuery}
            onHeroQueryChange={setHeroQuery}
            onHeroSubmit={(q) => sendPromptToAgent(q)}
            tripRequest={tripRequest}
            onTripRequestChange={setTripRequest}
            onSendPlan={handleDashboardPlan}
            activities={activities}
            onActivity={handleActivity}
            itinerary={itinerary}
            onOpenItinerary={() => navigate("itinerary")}
          />
        </div>

        {activePage === "destinations" && (
          <DestinationsPage
            selectedDestination={tripRequest.destination}
            onSelectDestination={(dest) => {
              setTripRequest((p) => ({ ...p, destination: dest }));
              navigate("planner");
            }}
          />
        )}

        {activePage === "ecosystem" && <EcosystemPage partnerStatus={partnerStatus} />}

        {activePage === "itinerary" && (
          <ItineraryPage itinerary={itinerary} onGoToPlanner={() => navigate("planner")} />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>TripWeave — Open Agentic Travel Network</span>
          <span>5 Independent Agentic Websites • Neuro SAN HOCON • Official Browser Runtime</span>
        </div>
      </footer>
    </div>
  );
}
