import { Building2, Compass, Train, UtensilsCrossed } from "lucide-react";

export const PARTNER_DIRECTORY = [
  {
    id: "hotel",
    name: "TripWeave Hotel Agent",
    role: "Accommodation & Demo Bookings",
    origin: "http://127.0.0.1:8081",
    networkUrl: "http://127.0.0.1:8081/tripweave_hotel",
    capabilities: ["search_hotels", "get_hotel_details", "create_demo_booking (local-only)"],
    icon: Building2,
    accent: "text-emerald-600",
  },
  {
    id: "transport",
    name: "TripWeave Transport Agent",
    role: "Bus, Train & Private Car Routes",
    origin: "http://127.0.0.1:8082",
    networkUrl: "http://127.0.0.1:8082/tripweave_transport",
    capabilities: ["search_transport", "compare_transport_options"],
    icon: Train,
    accent: "text-cyan-600",
  },
  {
    id: "tourism",
    name: "TripWeave Tourism Agent",
    role: "Attractions & Sightseeing Schedules",
    origin: "http://127.0.0.1:8083",
    networkUrl: "http://127.0.0.1:8083/tripweave_tourism",
    capabilities: ["search_attractions", "get_attraction_details"],
    icon: Compass,
    accent: "text-emerald-600",
  },
  {
    id: "restaurant",
    name: "TripWeave Restaurant Agent",
    role: "Cuisine, Dietary Filters & Menus",
    origin: "http://127.0.0.1:8084",
    networkUrl: "http://127.0.0.1:8084/tripweave_restaurant",
    capabilities: ["search_restaurants", "get_restaurant_menu"],
    icon: UtensilsCrossed,
    accent: "text-cyan-600",
  },
];
