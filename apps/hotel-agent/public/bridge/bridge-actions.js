import { HOTELS, getHotelById, searchHotels } from "../domain/hotels.js";

export function registerActions(actions) {
  actions.register({
    name: "search_hotels",
    description: "Search available demonstration hotels by destination, maximum nightly price in INR, and guest count.",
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
          description: "Target travel destination."
        },
        maxPricePerNight: {
          type: "number",
          minimum: 500,
          maximum: 50000,
          description: "Optional maximum nightly budget in INR."
        },
        guests: {
          type: "integer",
          minimum: 1,
          maximum: 6,
          description: "Number of guests."
        }
      },
      required: ["destination"]
    },
    execute(args) {
      const results = searchHotels(args);
      return {
        ok: true,
        dataProvenance: "Static Demo Data",
        count: results.length,
        hotels: results
      };
    }
  });

  actions.register({
    name: "get_hotel_details",
    description: "Retrieve detailed room types, amenities, check-in/out times, and cancellation policies for a hotel ID.",
    effect: "read",
    availability: "bridge",
    callerOrigins: ["*"],
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        hotelId: {
          type: "string",
          enum: HOTELS.map((h) => h.id),
          description: "The hotel ID returned by search_hotels."
        }
      },
      required: ["hotelId"]
    },
    execute(args) {
      const hotel = getHotelById(args.hotelId);
      if (!hotel) {
        return { ok: false, reason: `Hotel '${args.hotelId}' not found.` };
      }
      return { ok: true, dataProvenance: "Static Demo Data", hotel };
    }
  });
}
