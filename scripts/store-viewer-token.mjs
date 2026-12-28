import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const envPath = path.join(root, ".env.local");

const result = spawnSync(
  "pnpm",
  [
    "exec",
    "sanity",
    "tokens",
    "create",
    "afya5-next-viewer",
    "--project",
    "1ro8h59m",
    "--role=viewer",
    "--yes",
    "--json",
  ],
  { cwd: root, encoding: "utf8", shell: true },
);

if (result.status !== 0) {
  process.stderr.write(result.stderr || "Token create failed\n");
  process.exit(result.status ?? 1);
}

const jsonStart = result.stdout.indexOf("{");
const parsed = JSON.parse(result.stdout.slice(jsonStart));
const token = parsed.token || parsed.key;
if (!token) {
  process.stderr.write("Token create did not return a key\n");
  process.exit(1);
}

let env = fs.existsSync(envPath) ? fs.readFileSync(envPath, "utf8") : "";
if (!env.includes("SANITY_VIEWER_TOKEN=")) {
  env = `${env.trimEnd()}\nSANITY_VIEWER_TOKEN=${token}\n`;
  fs.writeFileSync(envPath, env);
  console.log("Wrote SANITY_VIEWER_TOKEN to .env.local");
} else {
  console.log("SANITY_VIEWER_TOKEN already present in .env.local");
}
