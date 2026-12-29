import { execFileSync, spawn } from "node:child_process";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const server = path.join(root, ".reference/agentic-web/skills/agentify-website/scripts/serve_site.mjs");
const checkPartner = path.join(root, ".reference/agentic-web/skills/agentify-website/scripts/check_partner.mjs");
const checkSite = path.join(root, ".reference/agentic-web/conformance/check_site.mjs");

const sites = [
  { app: "travel-planner", url: "http://127.0.0.1:8080/", networkUrl: "http://127.0.0.1:8080/tripweave_planner", args: ["--host", "127.0.0.1", "--port", "8080", "--open-as", "127.0.0.1"] },
  { app: "hotel-agent", url: "http://localhost:8081/", networkUrl: "http://localhost:8081/tripweave_hotel", args: ["--host", "127.0.0.1", "--port", "8081", "--open-as", "localhost"] },
  { app: "transport-agent", url: "http://[::1]:8082/", networkUrl: "http://[::1]:8082/tripweave_transport", args: ["--host", "::1", "--port", "8082"] },
  { app: "tourism-agent", url: "http://localhost:8083/", networkUrl: "http://localhost:8083/tripweave_tourism", args: ["--host", "127.0.0.1", "--port", "8083", "--open-as", "localhost"] },
  { app: "restaurant-agent", url: "http://localhost:8084/", networkUrl: "http://localhost:8084/tripweave_restaurant", args: ["--host", "127.0.0.1", "--port", "8084", "--open-as", "localhost"] },
];

const children = sites.map((site) =>
  spawn(process.execPath, [server, path.join(root, "apps", site.app, "dist"), ...site.args], {
    stdio: "ignore",
  })
);

function cleanup() {
  for (const child of children) {
    try {
      child.kill("SIGTERM");
    } catch {}
  }
}

process.on("exit", cleanup);
process.on("SIGINT", () => {
  cleanup();
  process.exit(130);
});

await new Promise((r) => setTimeout(r, 1500));

let hasFailure = false;

try {
  console.log("=== Partner Checks (check_partner.mjs from origin http://127.0.0.1:8080) ===");
  for (const partner of sites.slice(1)) {
    console.log(`\n--- Checking partner: ${partner.networkUrl} ---`);
    try {
      execFileSync(process.execPath, [checkPartner, partner.networkUrl, "--origin", "http://127.0.0.1:8080"], {
        stdio: "inherit",
      });
    } catch (e) {
      hasFailure = true;
      console.error(`Partner check failed for ${partner.app}:`, e.message);
    }
  }

  console.log("\n=== Official Conformance Checks (conformance/check_site.mjs --local-site --scripted-only) ===");
  for (const site of sites) {
    console.log(`\n--- Conformance check: ${site.app} (${site.url}) ---`);
    try {
      execFileSync(
        process.execPath,
        [checkSite, site.url, "--local-site", "--scripted-only"],
        { stdio: "inherit" }
      );
    } catch (e) {
      hasFailure = true;
      console.error(`Conformance check exited non-zero for ${site.app}:`, e.message);
    }
  }
} finally {
  cleanup();
}

if (hasFailure) {
  process.exitCode = 1;
}
