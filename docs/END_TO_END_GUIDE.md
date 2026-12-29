# TripWeave — Complete End-to-End User Guide

> **Hackathon Notice:** TripWeave was built exclusively for the **Cognizant Open Agentic Web Challenge (MVP 0.3)**. All hotel, transport, attraction, and restaurant inventories are **static demonstration datasets** with **indicative INR prices**. No real payments, live tickets, or external bookings are processed.

---

## 1. Architecture Overview

TripWeave consists of **5 independently deployable agentic websites**:

| Website | Local URL | Network Name | Role |
| --- | --- | --- | --- |
| **Travel Planner** | `http://127.0.0.1:8080/` | `tripweave_planner` | Coordinates trip planning, consent cards, activity log, and itinerary |
| **Hotel Agent** | `http://127.0.0.1:8081/` | `tripweave_hotel` | Accommodation discovery & confirmed demo bookings (`irreversible`) |
| **Transport Agent** | `http://127.0.0.1:8082/` | `tripweave_transport` | Bus, train, and private car route search & comparison |
| **Tourism Agent** | `http://127.0.0.1:8083/` | `tripweave_tourism` | Attractions, opening hours, entry fees & sightseeing schedules |
| **Restaurant Agent** | `http://127.0.0.1:8084/` | `tripweave_restaurant` | Restaurants, cuisines, dietary filters & indicative menus |

---

## 2. How to Start All Services

```shell
npm install
npm run build
npm run serve
```

---

## 3. Connecting Your Own LLM (BYOK)

TripWeave never stores or hardcodes API keys. Every visitor connects their own OpenAI-compatible provider directly in the browser:

1. Open `http://127.0.0.1:8080/`.
2. Inside the **TripWeave Travel Planner** chat panel, expand **AI model settings**.
3. Either click **Connect with Otari / OpenRouter**, **or** open **Advanced settings (optional)** and enter:
   - **API key** (your own key from your provider)
   - **Provider URL** (must allow browser CORS)
   - **Model** (see compatibility table below)
4. Click **Save setup** and **Save and start**.

### Model Compatibility & 90-Second Runtime Limit

The official Open Agentic Web browser runtime enforces a **90-second per-message deadline**.

| Provider / Model | Status | Notes |
| --- | --- | --- |
| **Sarvam AI** · `sarvam-105b-conversations` | **Recommended** | Fast tool calling; verified 4-partner run in ~56s active time |
| **OpenAI / OpenRouter** · `openai/gpt-4o-mini` | **Recommended** | Fast, reliable tool calling (requires funded key) |
| **OpenRouter** · `google/gemini-2.5-flash` | **Recommended** | Fast, reliable tool calling (requires funded key) |
| **Sarvam AI** · `sarvam-105b` | Avoid | Streams reasoning tokens only; emits no tool calls |
| **OpenRouter** · `google/gemma-4-31b-it:free` | Unreliable | Frequent HTTP 429 rate limits on shared free pool |
| **OpenRouter** · `nvidia/nemotron-3.5-super-vl:free`, `recursive/flint-v1.1:free` | Unreliable | Often exceeds the 90-second per-message deadline |
| **Google AI Studio** · `models/gemini-3.8-flash`, `models/gemini-flash-latest` | Unreliable | Frequent HTTP 503 during peak demand |

---

## 4. Complete End-to-End Demo Flow

1. On `/` (**Planner**), click one of the one-click demo prompt chips—for example:
   - **3-Day Ooty Trip (₹18,000)**
   - **2-Day Kodaikanal Veg Trip**
   - **Weekend Bengaluru Heritage**
2. The prompt is sent directly to the Travel Planner Agent.
3. Approve each of the 4 partner **Consent Cards** (**Hotel**, **Transport**, **Tourism**, **Restaurant**) using **Allow** (or **Always allow**). Once answered, consent cards automatically clear from the chat UI.
4. All 4 partner networks execute in parallel via their cross-origin `bridge/action-bridge.html` frames.
5. Watch live `TraceBus` events in the **Live Activity** tab on the right panel.
6. When complete, the **Itinerary** tab displays the **Ready** badge and summary. Click **View Full Day-by-Day Itinerary** (or open `/itinerary`).

---

## 5. Security Checklist

- **No Secrets in Source or Public Files**: Verified via official conformance check (`F1 files.secrets: PASS`).
- **BYOK Isolation**: Visitor API keys stay in browser `localStorage` and are sent **only** to the selected LLM router—never to partner websites (`P6 page.key: PASS`).
- **Closed Peer Policy**: Every manifest sets `"peer_policy": { "mode": "closed" }`, allowing only origins in `allowed_peers`.
- **Consent Before Contact**: Visitors approve each partner origin and preview the first 140 characters of the request before any cross-origin fetch (`P5 page.partner: PASS`).
- **Action Effect Separation**: Partner bridges expose only `read` catalog actions; `create_demo_booking` (`irreversible`) stays local-only on the Hotel Agent page and requires explicit dialog confirmation (`P4 page.asks: PASS`).
- **Local Dev Key Warning**: On loopback hosts (`127.0.0.1` / `localhost`), the official runtime mirrors BYOK profiles to a host cookie for convenience across ports. Use a low-limit test key locally, and click **Delete setup** in AI model settings when finished.
