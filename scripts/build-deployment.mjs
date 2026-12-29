import { execFileSync } from "node:child_process";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const builder = path.join(root, ".reference/agentic-web/skills/agentify-website/scripts/build_network.mjs");

const sites = [
  {
    app: "travel-planner",
    network: "tripweave_planner",
    localOrigin: "http://127.0.0.1:8080",
    prodOrigin: process.env.TRIPWEAVE_PLANNER_URL || "https://tripweave-planner.vercel.app",
  },
  {
    app: "hotel-agent",
    network: "tripweave_hotel",
    localOrigin: "http://127.0.0.1:8081",
    prodOrigin: process.env.TRIPWEAVE_HOTEL_URL || "https://tripweave-hotel.vercel.app",
  },
  {
    app: "transport-agent",
    network: "tripweave_transport",
    localOrigin: "http://127.0.0.1:8082",
    prodOrigin: process.env.TRIPWEAVE_TRANSPORT_URL || "https://tripweave-transport.vercel.app",
  },
  {
    app: "tourism-agent",
    network: "tripweave_tourism",
    localOrigin: "http://127.0.0.1:8083",
    prodOrigin: process.env.TRIPWEAVE_TOURISM_URL || "https://tripweave-tourism.vercel.app",
  },
  {
    app: "restaurant-agent",
    network: "tripweave_restaurant",
    localOrigin: "http://127.0.0.1:8084",
    prodOrigin: process.env.TRIPWEAVE_RESTAURANT_URL || "https://tripweave-restaurant.vercel.app",
  },
];

function vercelConfig(network) {
  return JSON.stringify(
    {
      headers: [
        {
          source: "/(agent-manifest\\.json|" + network + "\\.network\\.json|links\\.json|agent-mcp\\.json|\\.well-known/nsdeploy\\.json|\\.well-known/nsdeploy-agent\\.json)",
          headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
        },
        {
          source: "/runtime/sandbox-worker.js",
          headers: [
            {
              key: "Content-Security-Policy",
              value: "default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'",
            },
          ],
        },
      ],
    },
    null,
    2
  );
}

function netlifyHeaders(network) {
  const publicFiles = [
    "/agent-manifest.json",
    `/${network}.network.json`,
    "/links.json",
    "/agent-mcp.json",
    "/.well-known/nsdeploy.json",
    "/.well-known/nsdeploy-agent.json",
  ];
  return (
    publicFiles.map((f) => `${f}\n  Access-Control-Allow-Origin: *\n`).join("") +
    "/runtime/sandbox-worker.js\n" +
    "  Content-Security-Policy: default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'\n"
  );
}

const outArg = process.argv[2] || "deployment-dist";
const outDir = path.resolve(root, outArg);
await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

for (const site of sites) {
  const distSrc = path.join(root, "apps", site.app, "dist");
  const target = path.join(outDir, site.app);
  await cp(distSrc, target, { recursive: true });

  for (const rel of [`${site.network}.hocon`, "agent-manifest.json", "site-actions.js"]) {
    const filePath = path.join(target, rel);
    let content = await readFile(filePath, "utf8");
    for (const peer of sites) {
      content = content.replaceAll(peer.localOrigin, peer.prodOrigin);
    }
    await writeFile(filePath, content);
  }

  execFileSync(
    process.execPath,
    [builder, path.join(target, `${site.network}.hocon`), "--manifest", path.join(target, "agent-manifest.json")],
    { stdio: "inherit", cwd: target }
  );
  await rm(path.join(target, `${site.network}.hocon`));
  await writeFile(path.join(target, "_headers"), netlifyHeaders(site.network));
  await writeFile(path.join(target, "vercel.json"), vercelConfig(site.network));
}

console.log(`\nProduction-ready static bundles written to ${outDir}`);
