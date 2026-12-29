import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const officialRuntime = path.join(root, ".reference/agentic-web/skills/agentify-website/runtime");

const apps = [
  { name: "travel-planner", domainFile: "destinations.js" },
  { name: "hotel-agent", domainFile: "hotels.js" },
  { name: "transport-agent", domainFile: "transport.js" },
  { name: "tourism-agent", domainFile: "tourism.js" },
  { name: "restaurant-agent", domainFile: "restaurants.js" },
];

for (const app of apps) {
  const publicDir = path.join(root, "apps", app.name, "public");
  const runtimeTarget = path.join(publicDir, "runtime");
  const domainTarget = path.join(publicDir, "domain");

  await mkdir(publicDir, { recursive: true });
  await rm(runtimeTarget, { recursive: true, force: true });
  await cp(officialRuntime, runtimeTarget, { recursive: true });

  await mkdir(domainTarget, { recursive: true });
  await cp(
    path.join(root, "packages/shared-data/src", app.domainFile),
    path.join(domainTarget, app.domainFile)
  );
  console.log(`Synced official runtime & ${app.domainFile} -> apps/${app.name}/public/`);
}
