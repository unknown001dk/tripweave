# TripWeave — 2-Minute Hackathon Demo Script

## 0:00 – 0:20 | The Problem & Open Agentic Web Vision
- **Hook**: *"Today's travel assistants are closed monoliths—one AI model guesses hotels, routes, and restaurants from stale training data. TripWeave is different: it's an **Open Agentic Travel Network** built on the Cognizant Open Agentic Web MVP 0.3 specification."*
- **Show**: `http://127.0.0.1:8080/` (or your deployed `https://tripweave-planner.vercel.app/`). Point out the **Connected Agent Ecosystem** section showing 5 independent websites, each with its own origin, `agent-manifest.json`, Neuro SAN `.network.json`, and cross-origin `bridge/`.

## 0:20 – 0:45 | Pluggable Inference (BYOK) & Trust Boundaries
- **Show**: Scroll to **TripWeave Travel Planner Agent** and open **⚙ AI model settings**.
- **Explain**: *"No API keys are stored in our servers or public manifests. The visitor brings their own OpenAI-compatible key—sent only to their chosen LLM router, never to partner websites."*

## 0:45 – 1:25 | Live Cross-Website Collaboration & Consent
- **Action**: Click **Plan My Trip** with:
  > *"Plan a 3-day trip to Ooty for two people starting January 15, 2027, with a total budget of ₹18,000."*
- **Show**:
  1. **Live Agent Execution Activity** panel streaming real `TraceBus` events.
  2. **Consent Cards**: Approve each of the 4 independent partner websites (**Hotel**, **Transport**, **Tourism**, **Restaurant**). Highlight that each consent card shows the partner's origin and the first 140 characters of the request before any cross-origin fetch happens.
  3. **Consolidated Travel Itinerary**: Day-by-day schedule, vegetarian dining options, indicative INR cost breakdown, and partner source attributions.

## 1:25 – 1:50 | Irreversible Action Safety on Hotel Agent
- **Show**: Switch to **TripWeave Hotel Agent** (`http://localhost:8081/` or `https://tripweave-hotel.vercel.app/`).
- **Action**: Ask the Hotel Agent to create a demo booking.
- **Highlight**: `create_demo_booking` is classified as `irreversible`, so the browser runtime halts and displays an explicit confirmation dialog with full details before generating a `TW-HTL-*` demo reference via `sly_data`.

## 1:50 – 2:00 | Wrap-up
- *"Five independent agentic websites, zero simulated orchestration, full Stage 1 Open Agentic Web conformance—ready for the open web."*
