import { createClient } from "@sanity/client";
import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const envPath = path.join(root, ".env.local");

function loadEnvLocal() {
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const index = trimmed.indexOf("=");
    if (index === -1) continue;
    const key = trimmed.slice(0, index);
    const value = trimmed.slice(index + 1).replace(/^["']|["']$/g, "");
    if (process.env[key] === undefined) process.env[key] = value;
  }
}

loadEnvLocal();

const catalog = JSON.parse(
  fs.readFileSync(path.join(root, "scripts", "catalog-seed.json"), "utf8"),
);

const projectId =
  process.env.SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset =
  process.env.SANITY_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion =
  process.env.SANITY_API_VERSION ||
  process.env.NEXT_PUBLIC_SANITY_API_VERSION ||
  "2026-06-24";

if (!projectId) {
  throw new Error("Missing SANITY_PROJECT_ID");
}

function mintEditorToken() {
  const result = spawnSync(
    "pnpm",
    [
      "exec",
      "sanity",
      "tokens",
      "create",
      "afya5-seed-editor",
      "--project",
      projectId,
      "--role=editor",
      "--yes",
      "--json",
      "--expires-at",
      "2027-01-04",
    ],
    { cwd: root, encoding: "utf8", shell: true },
  );
  if (result.status !== 0) {
    throw new Error(result.stderr || "Failed to mint editor token");
  }
  const parsed = JSON.parse(result.stdout);
  return parsed.token || parsed.key;
}

const token = process.env.SANITY_API_WRITE_TOKEN || mintEditorToken();

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
});

const existing = await client.fetch(`*[_type == "product"].slug.current`);
const existingSlugs = new Set(existing ?? []);

const transaction = client.transaction();

transaction.createOrReplace({
  _id: "siteSettings",
  _type: "siteSettings",
  title: catalog.siteSettings.title,
  tagline: catalog.siteSettings.tagline,
  contacts: catalog.siteSettings.contacts,
});

for (const product of catalog.products) {
  if (existingSlugs.has(product.id)) continue;
  transaction.create({
    _type: "product",
    name: product.name,
    slug: { _type: "slug", current: product.id },
    variant: product.variant,
    eyebrow: product.eyebrow,
    blurb: product.blurb,
    sizes: product.sizes,
    askText: product.askText,
    aboutText: product.aboutText,
    packPhotos: product.images,
    intro: product.detail.intro,
    benefits: product.detail.benefits,
    bestFor: product.detail.bestFor,
  });
}

await transaction.commit();
console.log("Seeded site settings and any missing products.");
