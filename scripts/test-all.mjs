import { execFileSync } from "node:child_process";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

console.log("=== 1. Checking all 5 HOCON networks & manifests ===");
execFileSync(process.execPath, [path.join(root, "scripts/build-networks.mjs"), "--check"], { stdio: "inherit" });

console.log("\n=== 2. Running Node unit tests for website actions & bridges ===");
execFileSync(process.execPath, ["--test", path.join(root, "tests/actions.test.mjs")], { stdio: "inherit" });
