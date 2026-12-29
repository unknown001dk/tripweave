const DEFAULT_PARTNERS = [
  { name: "TripWeave Hotel Agent", pageUrl: "http://127.0.0.1:8081", networkUrl: "http://127.0.0.1:8081/tripweave_hotel" },
  { name: "TripWeave Transport Agent", pageUrl: "http://127.0.0.1:8082", networkUrl: "http://127.0.0.1:8082/tripweave_transport" },
  { name: "TripWeave Tourism Agent", pageUrl: "http://127.0.0.1:8083", networkUrl: "http://127.0.0.1:8083/tripweave_tourism" },
  { name: "TripWeave Restaurant Agent", pageUrl: "http://127.0.0.1:8084", networkUrl: "http://127.0.0.1:8084/tripweave_restaurant" }
];

export function registerActions(actions) {
  actions.register({
    name: "collect_travel_preferences",
    description: "Read the visitor's current trip parameters (destination, dates, travellers, budget, preferences) and partner website links.",
    effect: "read",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {}
    },
    execute() {
      if (globalThis.__tripweavePlannerPage) {
        return {
          ok: true,
          ...globalThis.__tripweavePlannerPage.getPreferences()
        };
      }
      return {
        ok: true,
        tripRequest: {
          destination: "Ooty",
          origin: "Coimbatore",
          startDate: "2027-01-15",
          endDate: "2027-01-18",
          days: 3,
          travellers: 2,
          budgetInr: 18000,
          preferences: ["Nature & Views", "Vegetarian"]
        },
        partners: DEFAULT_PARTNERS,
        hasItinerary: false
      };
    }
  });

  actions.register({
    name: "create_trip_request",
    description: "Save extracted destination, duration, dates, traveller count, budget, and preferences onto the Travel Planner dashboard.",
    effect: "write",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        destination: {
          type: "string",
          enum: ["Ooty", "Kodaikanal", "Coimbatore", "Chennai", "Bengaluru"],
          description: "Target travel destination."
        },
        origin: {
          type: "string",
          maxLength: 60,
          description: "Optional departure city."
        },
        startDate: {
          type: "string",
          format: "date",
          description: "Trip start date (YYYY-MM-DD)."
        },
        endDate: {
          type: "string",
          format: "date",
          description: "Trip end date (YYYY-MM-DD)."
        },
        days: {
          type: "integer",
          minimum: 1,
          maximum: 14,
          description: "Number of days."
        },
        travellers: {
          type: "integer",
          minimum: 1,
          maximum: 10,
          description: "Number of travellers."
        },
        budgetInr: {
          type: "number",
          minimum: 1000,
          maximum: 500000,
          description: "Total trip budget in INR."
        },
        preferences: {
          type: "array",
          maxItems: 8,
          items: { type: "string", maxLength: 40 },
          description: "Traveller preferences."
        }
      },
      required: ["destination", "days", "travellers", "budgetInr"]
    },
    execute(args) {
      const updated = globalThis.__tripweavePlannerPage
        ? globalThis.__tripweavePlannerPage.setTripRequest(args)
        : args;
      return { ok: true, tripRequest: updated };
    }
  });

  actions.register({
    name: "generate_itinerary",
    description: "Publish the consolidated day-by-day travel itinerary with indicative cost breakdown and partner attributions to the dashboard.",
    effect: "write",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        destination: { type: "string", maxLength: 60, description: "Destination name." },
        durationDays: { type: "integer", minimum: 1, maximum: 14, description: "Trip duration in days." },
        travellers: { type: "integer", minimum: 1, maximum: 10, description: "Number of travellers." },
        budgetInr: { type: "number", minimum: 1000, description: "Target budget in INR." },
        overview: { type: "string", maxLength: 600, description: "Short trip summary." },
        days: {
          type: "array",
          minItems: 1,
          maxItems: 14,
          items: {
            type: "object",
            additionalProperties: false,
            properties: {
              day: { type: "integer", minimum: 1, maximum: 14 },
              title: { type: "string", maxLength: 100 },
              morning: { type: "string", maxLength: 240 },
              afternoon: { type: "string", maxLength: 240 },
              evening: { type: "string", maxLength: 240 }
            },
            required: ["day", "title", "morning", "afternoon", "evening"]
          },
          description: "Day-by-day schedule."
        },
        accommodationInr: { type: "number", minimum: 0, description: "Indicative accommodation total in INR." },
        transportInr: { type: "number", minimum: 0, description: "Indicative transport total in INR." },
        attractionsInr: { type: "number", minimum: 0, description: "Indicative attractions entry total in INR." },
        diningInr: { type: "number", minimum: 0, description: "Indicative dining total in INR." }
      },
      required: ["destination", "durationDays", "travellers", "budgetInr", "overview", "days"]
    },
    execute(args) {
      const accommodationInr = args.accommodationInr || 0;
      const transportInr = args.transportInr || 0;
      const attractionsInr = args.attractionsInr || 0;
      const diningInr = args.diningInr || 0;
      const estimatedTotalInr = accommodationInr + transportInr + attractionsInr + diningInr;
      const itinerary = {
        id: `itin-${Date.now()}`,
        destination: args.destination,
        durationDays: args.durationDays,
        travellers: args.travellers,
        budgetInr: args.budgetInr,
        overview: args.overview,
        days: args.days,
        attractionsSummary: [],
        restaurantsSummary: [],
        costBreakdown: {
          accommodationInr,
          transportInr,
          attractionsInr,
          diningInr,
          estimatedTotalInr,
          withinBudget: estimatedTotalInr <= args.budgetInr
        },
        attributions: [],
        generatedAt: new Date().toISOString()
      };
      if (globalThis.__tripweavePlannerPage) {
        globalThis.__tripweavePlannerPage.publishItinerary(itinerary);
      }
      return { ok: true, itinerary };
    }
  });
}
