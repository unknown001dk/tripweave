import { RESTAURANTS, getRestaurantMenu, searchRestaurants } from "../domain/restaurants.js";

export function registerActions(actions) {
  actions.register({
    name: "search_restaurants",
    description: "Find restaurants by destination, optional cuisine, dietary filter, and max budget for two.",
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
        cuisine: {
          type: "string",
          maxLength: 50,
          description: "Optional cuisine keyword."
        },
        dietary: {
          type: "string",
          enum: ["all", "Vegetarian", "Vegan", "Jain", "Non-Veg", "Gluten-Free"],
          description: "Optional dietary filter."
        },
        maxCostForTwoInr: {
          type: "number",
          minimum: 100,
          maximum: 20000,
          description: "Optional max indicative cost for two in INR."
        }
      },
      required: ["destination"]
    },
    execute(args) {
      const results = searchRestaurants(args);
      return { ok: true, dataProvenance: "Static Demo Data", count: results.length, restaurants: results };
    }
  });

  actions.register({
    name: "get_restaurant_menu",
    description: "Retrieve the available menu items, dietary tags, and indicative prices for a restaurant ID.",
    effect: "read",
    availability: "bridge",
    callerOrigins: ["*"],
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        restaurantId: {
          type: "string",
          enum: RESTAURANTS.map((r) => r.id),
          description: "Restaurant ID from search_restaurants."
        }
      },
      required: ["restaurantId"]
    },
    execute(args) {
      const menu = getRestaurantMenu(args.restaurantId);
      if (!menu) return { ok: false, reason: `Restaurant '${args.restaurantId}' not found.` };
      return { ok: true, dataProvenance: "Static Demo Data", restaurant: menu };
    }
  });
}
