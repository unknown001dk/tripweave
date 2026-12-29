import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { registerActions as registerHotelActions } from "../apps/hotel-agent/public/site-actions.js";
import { registerActions as registerHotelBridge } from "../apps/hotel-agent/public/bridge/bridge-actions.js";
import { registerActions as registerTransportActions } from "../apps/transport-agent/public/site-actions.js";
import { registerActions as registerTransportBridge } from "../apps/transport-agent/public/bridge/bridge-actions.js";
import { registerActions as registerTourismActions } from "../apps/tourism-agent/public/site-actions.js";
import { registerActions as registerTourismBridge } from "../apps/tourism-agent/public/bridge/bridge-actions.js";
import { registerActions as registerRestaurantActions } from "../apps/restaurant-agent/public/site-actions.js";
import { registerActions as registerRestaurantBridge } from "../apps/restaurant-agent/public/bridge/bridge-actions.js";
import { registerActions as registerPlannerActions } from "../apps/travel-planner/public/site-actions.js";

function collectActions(registerFn) {
  const map = new Map();
  registerFn({
    register(def) {
      map.set(def.name, def);
    },
  });
  return map;
}

describe("TripWeave Website Actions & Bridges", () => {
  it("Hotel Agent registers search_hotels, get_hotel_details, and irreversible create_demo_booking", () => {
    const actions = collectActions(registerHotelActions);
    assert.equal(actions.get("search_hotels").effect, "read");
    assert.equal(actions.get("get_hotel_details").effect, "read");
    assert.equal(actions.get("create_demo_booking").effect, "irreversible");

    const res = actions.get("search_hotels").execute({ destination: "Ooty", maxPricePerNight: 4000, guests: 2 });
    assert.equal(res.ok, true);
    assert.ok(res.count >= 1);

    const badBooking = actions.get("create_demo_booking").execute({
      hotelId: "htl-ooty-1",
      checkIn: "2027-01-18",
      checkOut: "2027-01-15",
      guests: 2,
      guestName: "Priya Nair",
    });
    assert.equal(badBooking.ok, false);

    const okBooking = actions.get("create_demo_booking").execute({
      hotelId: "htl-ooty-1",
      roomType: "Valley View Deluxe",
      checkIn: "2027-01-15",
      checkOut: "2027-01-18",
      guests: 2,
      guestName: "Priya Nair",
    });
    assert.equal(okBooking.ok, true);
    assert.equal(okBooking.booking.nights, 3);
    assert.ok(okBooking.sly_data.demo_hotel_booking_ref.startsWith("TW-HTL-"));
  });

  it("Hotel Bridge exposes only read actions with availability='bridge'", () => {
    const bridge = collectActions(registerHotelBridge);
    assert.equal(bridge.has("create_demo_booking"), false);
    assert.equal(bridge.get("search_hotels").availability, "bridge");
    assert.equal(bridge.get("get_hotel_details").availability, "bridge");
  });

  it("Transport Agent & Bridge search and compare bus, train, car", () => {
    const actions = collectActions(registerTransportActions);
    const bridge = collectActions(registerTransportBridge);
    assert.equal(bridge.get("search_transport").availability, "bridge");

    const res = actions.get("search_transport").execute({ destination: "Ooty" });
    assert.equal(res.ok, true);
    assert.equal(res.count, 3);

    const cmp = actions.get("compare_transport_options").execute({ optionIds: ["trn-ooty-1", "car-ooty-1"] });
    assert.equal(cmp.ok, true);
    assert.equal(cmp.comparison.cheapest.id, "trn-ooty-1");
    assert.equal(cmp.comparison.fastest.id, "car-ooty-1");
  });

  it("Tourism Agent & Bridge search attractions across destinations", () => {
    const actions = collectActions(registerTourismActions);
    const bridge = collectActions(registerTourismBridge);
    assert.equal(bridge.get("search_attractions").availability, "bridge");

    const res = actions.get("search_attractions").execute({ destination: "Ooty" });
    assert.equal(res.ok, true);
    assert.ok(res.count >= 4);
  });

  it("Restaurant Agent & Bridge filter by dietary preference and return menus", () => {
    const actions = collectActions(registerRestaurantActions);
    const bridge = collectActions(registerRestaurantBridge);
    assert.equal(bridge.get("search_restaurants").availability, "bridge");

    const res = actions.get("search_restaurants").execute({ destination: "Ooty", dietary: "Jain" });
    assert.equal(res.ok, true);
    assert.ok(res.count >= 1);

    const menu = actions.get("get_restaurant_menu").execute({ restaurantId: "rst-ooty-1" });
    assert.equal(menu.ok, true);
    assert.ok(menu.restaurant.menu.length >= 2);
  });

  it("Travel Planner registers collect_travel_preferences, create_trip_request, generate_itinerary", () => {
    const actions = collectActions(registerPlannerActions);
    assert.equal(actions.get("collect_travel_preferences").effect, "read");
    assert.equal(actions.get("create_trip_request").effect, "write");
    assert.equal(actions.get("generate_itinerary").effect, "write");

    const prefs = actions.get("collect_travel_preferences").execute({});
    assert.equal(prefs.ok, true);
    assert.equal(prefs.partners.length, 4);

    const itin = actions.get("generate_itinerary").execute({
      destination: "Ooty",
      durationDays: 3,
      travellers: 2,
      budgetInr: 18000,
      overview: "3-day Ooty nature & heritage itinerary.",
      days: [
        { day: 1, title: "Arrival & Gardens", morning: "Toy train", afternoon: "Botanical Gardens", evening: "Ooty Lake" },
      ],
      accommodationInr: 10200,
      transportInr: 990,
      attractionsInr: 650,
      diningInr: 3300,
    });
    assert.equal(itin.ok, true);
    assert.equal(itin.itinerary.costBreakdown.withinBudget, true);
  });
});
