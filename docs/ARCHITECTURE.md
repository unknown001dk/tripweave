# TripWeave Architecture — Open Agentic Travel Network

TripWeave is a genuine **Open Agentic Web (MVP 0.3)** multi-website ecosystem built for the Cognizant Open Agentic Web Challenge. Instead of simulating five agents inside a single monolith, TripWeave deploys **five independent agentic websites**, each with its own origin, `agent-manifest.json`, Neuro SAN HOCON / `.network.json`, `site-actions.js`, and cross-origin `bridge/action-bridge.html`.

## System Topology

```mermaid
flowchart TD
    User["Visitor Browser (BYOK LLM Key)"] --> TP["TripWeave Travel Planner<br/>127.0.0.1:8080 / tripweave_planner"]
    TP --> RT["Official Open Agentic Web<br/>Browser Runtime (unchanged)"]
    RT -->|Consent Card + CORS| H["Hotel Agentic Website<br/>localhost:8081 / tripweave_hotel"]
    RT -->|Consent Card + CORS| TR["Transport Agentic Website<br/>[::1]:8082 / tripweave_transport"]
    RT -->|Consent Card + CORS| TO["Tourism Agentic Website<br/>localhost:8083 / tripweave_tourism"]
    RT -->|Consent Card + CORS| R["Restaurant Agentic Website<br/>localhost:8084 / tripweave_restaurant"]
    H -->|bridge/action-bridge.html| HD["Static Hotel Dataset"]
    TR -->|bridge/action-bridge.html| TRD["Static Transport Dataset"]
    TO -->|bridge/action-bridge.html| TOD["Static Tourism Dataset"]
    R -->|bridge/action-bridge.html| RD["Static Restaurant Dataset"]
```

## Trust Boundaries & Security

1. **Visitor Consent Before Contact**: `engine.onConsent` presents a consent card identifying the partner's label, origin host, and the first 140 characters of the request before any manifest or network file is fetched.
2. **Closed Peer Policy**: Every site sets `"peer_policy": { "mode": "closed" }`. Only origins explicitly listed in `allowed_peers` may be contacted.
3. **API Key Isolation (BYOK)**: The visitor's LLM API key remains in the caller browser's origin-scoped storage and is sent only to the selected OpenAI-compatible LLM router—never to partner websites, manifests, or prompts.
4. **Minimal Context Sharing**: Partner networks receive only the concise task request—never private chat history or `sly_data`.
5. **Action Effect Classification & Confirmation**:
   - `read`: Read-only catalog/state lookups.
   - `write`: Reversible UI state updates (`create_trip_request`, `generate_itinerary`).
   - `irreversible`: Requires explicit user confirmation dialog (`create_demo_booking` on Hotel Agent).
6. **Cross-Origin Bridge Isolation**: Partner websites expose only read-only catalog actions via `bridge/bridge-actions.js` (`availability: "bridge"`, `callerOrigins: ["*"]`).

## Five Independent Websites

| Website | Network Name | Front Agent | Local Origin | Actions |
| --- | --- | --- | --- | --- |
| Travel Planner | `tripweave_planner` | `travel_planner` | `http://127.0.0.1:8080` | `collect_travel_preferences`, `create_trip_request`, `generate_itinerary` |
| Hotel Agent | `tripweave_hotel` | `hotel_concierge` | `http://localhost:8081` | `search_hotels`, `get_hotel_details`, `create_demo_booking` (irreversible) |
| Transport Agent | `tripweave_transport` | `transport_coordinator` | `http://[::1]:8082` | `search_transport`, `compare_transport_options` |
| Tourism Agent | `tripweave_tourism` | `tourism_guide` | `http://localhost:8083` | `search_attractions`, `get_attraction_details` |
| Restaurant Agent | `tripweave_restaurant` | `dining_curator` | `http://localhost:8084` | `search_restaurants`, `get_restaurant_menu` |
