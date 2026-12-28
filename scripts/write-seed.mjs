import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(
  fs.readFileSync(path.join(root, "scripts", "catalog-seed.json"), "utf8"),
);

const docs = [
  {
    _id: "siteSettings",
    _type: "siteSettings",
    title: catalog.siteSettings.title,
    tagline: catalog.siteSettings.tagline,
    contacts: catalog.siteSettings.contacts,
  },
  ...catalog.products.map((product) => ({
    _id: `seed.product.${product.id}`,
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
  })),
];

const ndjson = docs.map((doc) => JSON.stringify(doc)).join("\n") + "\n";
fs.writeFileSync(path.join(root, "scripts", "seed.ndjson"), ndjson);
console.log(`Wrote ${docs.length} documents to scripts/seed.ndjson`);
