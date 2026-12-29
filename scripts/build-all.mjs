import { execFileSync } from "node:child_process";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

console.log("=== 1. Syncing official runtime & domain data ===");
execFileSync(process.execPath, [path.join(root, "scripts/sync-runtime.mjs")], { stdio: "inherit" });

console.log("\n=== 2. Building & validating all 5 HOCON networks ===");
execFileSync(process.execPath, [path.join(root, "scripts/build-networks.mjs")], { stdio: "inherit" });

const apps = [
  "travel-planner",
  "hotel-agent",
  "transport-agent",
  "tourism-agent",
  "restaurant-agent",
];

for (const app of apps) {
  console.log(`\n=== 3. Building Vite bundle for ${app} ===`);
  execFileSync("npm", ["run", "build", `--workspace=apps/${app}`], {
    stdio: "inherit",
    cwd: root,
  });
}

console.log("\nAll 5 TripWeave agentic websites built successfully!");
