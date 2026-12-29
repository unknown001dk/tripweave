import { ATTRACTIONS, getAttractionById, searchAttractions } from "../domain/tourism.js";

export function registerActions(actions) {
  actions.register({
    name: "search_attractions",
    description: "Search sightseeing attractions and experiences by destination and optional category.",
    effect: "read",
    availability: "bridge",
    callerOrigins: ["*"],
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        destination: {
          type: "string",
          enum: ["Ooty", "Kodaikanal", "Coimbatore", "Chennai", "Bengaluru"],
          description: "Target destination."
        },
        category: {
          type: "string",
          enum: ["all", "Nature", "Viewpoint", "Heritage", "Cultural", "Adventure"],
          description: "Optional attraction category."
        }
      },
      required: ["destination"]
    },
    execute(args) {
      const results = searchAttractions(args);
      return { ok: true, dataProvenance: "Static Demo Data", count: results.length, attractions: results };
    }
  });

  actions.register({
    name: "get_attraction_details",
    description: "Get opening hours, entry fee, best time to visit, and highlights for an attraction ID.",
    effect: "read",
    availability: "bridge",
    callerOrigins: ["*"],
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        attractionId: {
          type: "string",
          enum: ATTRACTIONS.map((a) => a.id),
          description: "Attraction ID from search_attractions."
        }
      },
      required: ["attractionId"]
    },
    execute(args) {
      const attraction = getAttractionById(args.attractionId);
      if (!attraction) return { ok: false, reason: `Attraction '${args.attractionId}' not found.` };
      return { ok: true, dataProvenance: "Static Demo Data", attraction };
    }
  });
}
