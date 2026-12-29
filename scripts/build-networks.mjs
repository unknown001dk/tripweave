import { execFileSync } from "node:child_process";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const builder = path.join(root, ".reference/agentic-web/skills/agentify-website/scripts/build_network.mjs");
const isCheck = process.argv.includes("--check");

const networks = [
  { app: "hotel-agent", network: "tripweave_hotel" },
  { app: "transport-agent", network: "tripweave_transport" },
  { app: "tourism-agent", network: "tripweave_tourism" },
  { app: "restaurant-agent", network: "tripweave_restaurant" },
  { app: "travel-planner", network: "tripweave_planner" },
];

for (const { app, network } of networks) {
  const publicDir = path.join(root, "apps", app, "public");
  const hoconPath = path.join(publicDir, `${network}.hocon`);
  const manifestPath = path.join(publicDir, "agent-manifest.json");
  const args = [builder, hoconPath, "--manifest", manifestPath];
  if (isCheck) args.push("--check");

  console.log(`\n=== ${isCheck ? "Checking" : "Building"} ${app} (${network}) ===`);
  execFileSync(process.execPath, args, { stdio: "inherit", cwd: publicDir });
}
