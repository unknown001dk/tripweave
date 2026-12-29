# TripWeave Deployment Guide

All five TripWeave websites are static bundles that can be deployed independently to Vercel, Netlify, Cloudflare Pages, or any HTTPS static host supporting custom response headers.

## 1. Preparing Production HTTPS Bundles

Local development uses loopback origins (`127.0.0.1:8080`, `localhost:8081`, `[::1]:8082`, `localhost:8083`, `localhost:8084`). Before deploying to public HTTPS origins, run:

```shell
TRIPWEAVE_PLANNER_URL=https://tripweave-planner.vercel.app \
TRIPWEAVE_HOTEL_URL=https://tripweave-hotel.vercel.app \
TRIPWEAVE_TRANSPORT_URL=https://tripweave-transport.vercel.app \
TRIPWEAVE_TOURISM_URL=https://tripweave-tourism.vercel.app \
TRIPWEAVE_RESTAURANT_URL=https://tripweave-restaurant.vercel.app \
npm run deploy:prep
```

This script (`scripts/build-deployment.mjs`):
1. Copies each app's `dist/` into `deployment-dist/<app>/`.
2. Replaces all local loopback URLs with your production `https://` origins in `agent-manifest.json`, `site-actions.js`, and `.hocon`.
3. Re-runs the official `build_network.mjs` to regenerate `.network.json`, `agent-mcp.json`, `.well-known/nsdeploy*.json`, and `bridge/`.
4. Removes `.hocon` source files from the deployment output and generates both `vercel.json` and `_headers` (Netlify) with required CORS and CSP headers.

## 2. Required HTTP Headers

Every static host must serve these public artifacts with `Access-Control-Allow-Origin: *`:
- `/agent-manifest.json`
- `/<network>.network.json`
- `/links.json`
- `/agent-mcp.json`
- `/.well-known/nsdeploy.json`
- `/.well-known/nsdeploy-agent.json`

And serve `/runtime/sandbox-worker.js` with:
```text
Content-Security-Policy: default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'
```

Do **not** set `X-Frame-Options: DENY` or `SAMEORIGIN` on `/bridge/action-bridge.html`, as caller websites load partner bridges inside a hidden iframe.

## 3. Deploying to Vercel (5 Independent Projects)

```shell
cd deployment-dist/hotel-agent && vercel --prod
cd deployment-dist/transport-agent && vercel --prod
cd deployment-dist/tourism-agent && vercel --prod
cd deployment-dist/restaurant-agent && vercel --prod
cd deployment-dist/travel-planner && vercel --prod
```

## 4. Environment Variables

No server-side secrets or LLM API keys are used or stored in any published bundle. Visitors configure their own OpenAI-compatible provider (e.g., OpenRouter, Otari, OpenAI) directly in the browser's **⚙ AI model settings** panel (BYOK).
