# TripWeave Testing & Conformance Report

## 1. Network Build & Manifest Validation (`build_network.mjs --check`)

Command:
```shell
npm run check:networks
```
Result: **PASS (exit code 0)** — All 5 HOCON networks (`tripweave_hotel`, `tripweave_transport`, `tripweave_tourism`, `tripweave_restaurant`, `tripweave_planner`), manifests, discovery files (`.well-known/nsdeploy.json`, `.well-known/nsdeploy-agent.json`, `agent-mcp.json`), and `bridge/` artifacts validated with 0 errors and 0 warnings.

## 2. Website Actions & Bridge Unit Tests (`node --test`)

Command:
```shell
npm test
```
Result: **6/6 tests passed (exit code 0)** in `tests/actions.test.mjs`:
- Hotel Agent `search_hotels`, `get_hotel_details`, and `irreversible` `create_demo_booking` (validates dates, guest limits, returns `TW-HTL-*` ref in `sly_data`).
- Hotel Bridge exposes only `read` actions (`availability: "bridge"`), excluding `create_demo_booking`.
- Transport Agent & Bridge `search_transport` and `compare_transport_options`.
- Tourism Agent & Bridge `search_attractions` across destinations.
- Restaurant Agent & Bridge `search_restaurants` (dietary filters) and `get_restaurant_menu`.
- Travel Planner `collect_travel_preferences`, `create_trip_request`, and `generate_itinerary`.

## 3. Cross-Origin Partner Checks (`check_partner.mjs`)

Command (`scripts/run-conformance.mjs`):
```shell
node .reference/agentic-web/skills/agentify-website/scripts/check_partner.mjs <partner_network_url> --origin http://127.0.0.1:8080
```
Results:
- `http://localhost:8081/tripweave_hotel`: **OK** (200 on manifest, network JSON, `links.json`, `bridge/action-bridge.html`, `bridge/bridge-actions.js`)
- `http://[::1]:8082/tripweave_transport`: **OK**
- `http://localhost:8083/tripweave_tourism`: **OK**
- `http://localhost:8084/tripweave_restaurant`: **OK**

## 4. Official Conformance Checker (`conformance/check_site.mjs`)

Command (`scripts/run-conformance.mjs`):
```shell
node .reference/agentic-web/conformance/check_site.mjs <site_url> --local-site --scripted-only
```
Results (headless Chrome):
- `http://127.0.0.1:8080/` (`travel-planner`): **Result: PASS** (with local HTTP `WARN S2 site.https` and `--scripted-only` info)
- `http://localhost:8081/` (`hotel-agent`): **Result: PASS** (with local HTTP `WARN S2 site.https` and `--scripted-only` info)
- `http://[::1]:8082/` (`transport-agent`): **Result: PASS** (with local HTTP `WARN S2 site.https` and `--scripted-only` info)
- `http://localhost:8083/` (`tourism-agent`): **Result: PASS** (with local HTTP `WARN S2 site.https` and `--scripted-only` info)
- `http://localhost:8084/` (`restaurant-agent`): **Result: PASS** (with local HTTP `WARN S2 site.https` and `--scripted-only` info)

## Limitations & Notes

- **Live LLM Provider Execution**: Conformance was run with `--scripted-only` because no live LLM API key was configured in the test environment. To verify live model tool calling and partner handoffs end-to-end, run `npm run serve`, open `http://127.0.0.1:8080/`, and enter a BYOK API key (e.g., OpenRouter or Otari) in **⚙ AI model settings**.
- **HTTPS**: Local checks run over loopback HTTP (`127.0.0.1`, `localhost`, `[::1]`). Run `npm run deploy:prep` to generate HTTPS-configured static bundles for public hosting.
