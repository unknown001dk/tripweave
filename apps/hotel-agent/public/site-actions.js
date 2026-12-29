import { HOTELS, getHotelById, searchHotels, validateDemoBooking } from "./domain/hotels.js";

export function registerActions(actions) {
  actions.register({
    name: "search_hotels",
    description: "Search available demonstration hotels by destination, maximum nightly price in INR, and guest count.",
    effect: "read",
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

  actions.register({
    name: "create_demo_booking",
    description: "Create an explicitly confirmed demonstration hotel booking. Never processes real payments.",
    effect: "irreversible",
    slyData: {
      reads: [],
      writes: ["demo_hotel_booking_ref"]
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        hotelId: {
          type: "string",
          enum: HOTELS.map((h) => h.id),
          description: "Hotel ID to book."
        },
        roomType: {
          type: "string",
          maxLength: 80,
          description: "Room type name from get_hotel_details."
        },
        checkIn: {
          type: "string",
          format: "date",
          description: "Check-in date (YYYY-MM-DD)."
        },
        checkOut: {
          type: "string",
          format: "date",
          description: "Check-out date (YYYY-MM-DD)."
        },
        guests: {
          type: "integer",
          minimum: 1,
          maximum: 6,
          description: "Number of guests."
        },
        guestName: {
          type: "string",
          minLength: 2,
          maxLength: 80,
          description: "Primary guest full name."
        }
      },
      required: ["hotelId", "checkIn", "checkOut", "guests", "guestName"]
    },
    execute(args) {
      const check = validateDemoBooking(args);
      if (!check.ok) {
        return { ok: false, reason: check.reason, field: check.field };
      }
      const bookingRef = `TW-HTL-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
      const booking = {
        bookingRef,
        hotelId: check.hotel.id,
        hotelName: check.hotel.name,
        roomType: check.selectedRoom.type,
        destination: check.hotel.destination,
        checkIn: args.checkIn,
        checkOut: args.checkOut,
        guests: check.guests,
        nights: check.nights,
        totalIndicativeInr: check.totalIndicativeInr,
        guestName: check.guestName,
        status: "Confirmed (Demo)",
        createdAt: new Date().toISOString()
      };
      if (globalThis.__tripweaveHotelPage) {
        globalThis.__tripweaveHotelPage.recordDemoBooking(booking);
      }
      return {
        ok: true,
        dataProvenance: "Confirmed Demo Booking",
        booking,
        sly_data: {
          demo_hotel_booking_ref: bookingRef
        }
      };
    }
  });
}
