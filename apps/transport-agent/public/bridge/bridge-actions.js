import { TRANSPORT_OPTIONS, compareTransportOptions, searchTransport } from "../domain/transport.js";

export function registerActions(actions) {
  actions.register({
    name: "search_transport",
    description: "Search bus, train, and private car routes by destination, origin, transport category, and maximum price.",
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
        origin: {
          type: "string",
          maxLength: 60,
          description: "Optional departure city."
        },
        category: {
          type: "string",
          enum: ["all", "bus", "train", "car"],
          description: "Transport mode filter."
        },
        maxPriceInr: {
          type: "number",
          minimum: 100,
          maximum: 50000,
          description: "Optional maximum indicative price in INR."
        }
      },
      required: ["destination"]
    },
    execute(args) {
      const results = searchTransport(args);
      return { ok: true, dataProvenance: "Static Demo Data", count: results.length, options: results };
    }
  });

  actions.register({
    name: "compare_transport_options",
    description: "Compare multiple transport option IDs by indicative price and travel duration.",
    effect: "read",
    availability: "bridge",
    callerOrigins: ["*"],
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        optionIds: {
          type: "array",
          minItems: 1,
          maxItems: 5,
          items: {
            type: "string",
            enum: TRANSPORT_OPTIONS.map((t) => t.id)
          },
          description: "List of transport option IDs from search_transport."
        }
      },
      required: ["optionIds"]
    },
    execute(args) {
      return { ok: true, dataProvenance: "Static Demo Data", comparison: compareTransportOptions(args.optionIds) };
    }
  });
}
