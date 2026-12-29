# TripWeave Demo Walkthrough

## 1. Build and Serve All 5 Independent Websites

```shell
npm run build
npm run serve
```

This starts 5 independent HTTP servers with CORS headers via the official `serve_site.mjs`:
- **Travel Planner**: `http://127.0.0.1:8080/`
- **Hotel Agent**: `http://localhost:8081/`
- **Transport Agent**: `http://[::1]:8082/`
- **Tourism Agent**: `http://localhost:8083/`
- **Restaurant Agent**: `http://localhost:8084/`

## 2. Configure Your LLM Provider (BYOK)

1. Open `http://127.0.0.1:8080/` in your browser.
2. Scroll to **TripWeave Travel Planner Agent** and expand **⚙ AI model settings**.
3. Connect with **OpenRouter** or **Otari**, or paste your OpenAI-compatible API key (e.g. OpenRouter `sk-or-...` with a tool-calling model such as `openai/gpt-4o-mini` or `alibaba/qwen3.8-flash`) and click **Save and start**.

## 3. Run the End-to-End Travel Planning Flow

1. In the Hero search bar (or Planner Dashboard), enter:
   > *"Plan a 3-day trip to Ooty for two people under ₹18,000. Find accommodation, transportation, sightseeing locations and restaurants."*
2. Click **Plan My Trip**.
3. Watch the **Live Agent Execution Activity** panel as the Travel Planner analyzes your request and requests consent to contact each partner website:
   - Approve **TripWeave Hotel Agent** (`localhost:8081`)
   - Approve **TripWeave Transport Agent** (`[::1]:8082`)
   - Approve **TripWeave Tourism Agent** (`localhost:8083`)
   - Approve **TripWeave Restaurant Agent** (`localhost:8084`)
4. Observe the **Consolidated Travel Itinerary** panel update with day-by-day plans, indicative cost breakdown, and partner source attributions.

## 4. Test Irreversible Action Confirmation on Hotel Agent

1. Open `http://localhost:8081/` directly.
2. Configure your key in **⚙ AI model settings** and ask:
   > *"Book a demo stay at Nilgiri Mist Retreat from 2027-01-15 to 2027-01-18 for 2 guests under Priya Nair."*
3. Verify that the browser opens the explicit **Confirm Demo Hotel Booking?** dialog before `create_demo_booking` executes.
