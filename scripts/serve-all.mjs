import { spawn } from "node:child_process";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const server = path.join(root, ".reference/agentic-web/skills/agentify-website/scripts/serve_site.mjs");

const sites = [
  { app: "travel-planner", args: ["--host", "127.0.0.1", "--port", "8080"] },
  { app: "hotel-agent", args: ["--host", "127.0.0.1", "--port", "8081"] },
  { app: "transport-agent", args: ["--host", "127.0.0.1", "--port", "8082"] },
  { app: "tourism-agent", args: ["--host", "127.0.0.1", "--port", "8083"] },
  { app: "restaurant-agent", args: ["--host", "127.0.0.1", "--port", "8084"] },
];

const children = sites.map((site) => {
  const distDir = path.join(root, "apps", site.app, "dist");
  return spawn(process.execPath, [server, distDir, ...site.args], { stdio: "inherit" });
});

function shutdown() {
  for (const child of children) child.kill("SIGTERM");
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
