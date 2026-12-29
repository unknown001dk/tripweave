# TripWeave – Open Agentic Travel Network

**TripWeave** is a multi-website travel planning ecosystem built for the **Cognizant Open Agentic Web Challenge**, implementing the [Open Agentic Web MVP 0.3 Specification](https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/worldwide_agentic_web_mvp_spec.md) using the official Cognizant browser runtime (`runtime/` unchanged), Neuro SAN HOCON network definitions, and cross-origin agent communication.

## Five Independent Agentic Websites

1. **TripWeave Travel Planner** (`apps/travel-planner`, `tripweave_planner`, `http://127.0.0.1:8080`)
   - Natural-language travel planner, dashboard, live agent activity feed, consent cards, and consolidated itinerary renderer.
2. **TripWeave Hotel Agent** (`apps/hotel-agent`, `tripweave_hotel`, `http://localhost:8081`)
   - Accommodation discovery, room details, and explicitly confirmed demo bookings (`irreversible` action).
3. **TripWeave Transport Agent** (`apps/transport-agent`, `tripweave_transport`, `http://[::1]:8082`)
   - Bus, train, and private car route search and side-by-side comparison.
4. **TripWeave Tourism Agent** (`apps/tourism-agent`, `tripweave_tourism`, `http://localhost:8083`)
   - Sightseeing attractions, opening hours, entry fees, and area-organized schedules.
5. **TripWeave Restaurant Agent** (`apps/restaurant-agent`, `tripweave_restaurant`, `http://localhost:8084`)
   - Restaurant discovery with cuisine & dietary filters (Vegetarian, Vegan, Jain, Gluten-Free, Non-Veg) and menus.

All datasets cover **Ooty**, **Kodaikanal**, **Coimbatore**, **Chennai**, and **Bengaluru**, clearly labeled as `Static Demo Data`, `Indicative Price`, or `Confirmed Demo Booking`.

## Quick Start

Requires **Node.js 22+**.

```shell
# 1. Install dependencies
npm install

# 2. Build all 5 websites, validate HOCON networks, and generate .network.json
npm run build

# 3. Run network checks and unit tests
npm test

# 4. Serve all 5 independent websites with CORS headers
npm run serve
```

## Documentation

- [Architecture & Trust Boundaries](docs/ARCHITECTURE.md)
- [Deployment Guide (Vercel / Netlify)](docs/DEPLOYMENT.md)
- [Demo Walkthrough](docs/DEMO.md)
- [Testing & Conformance Report](docs/TESTING.md)
