import fs from "node:fs";

const src = fs.readFileSync("lib/products.ts", "utf8");
const start = src.indexOf("export const products: Product[] = [");
const arrStart = src.indexOf("= [", start) + 2;
let i = arrStart;
let depth = 0;
for (; i < src.length; i++) {
  if (src[i] === "[") depth++;
  else if (src[i] === "]") {
    depth--;
    if (depth === 0) {
      i++;
      break;
    }
  }
}
const js = src
  .slice(arrStart, i)
  .replace(
    /logoFallback/g,
    '{ src: "/assets/afyagold-logo.jpeg", alt: "AfyaGold logo — pack photo coming soon" }',
  );
const products = eval(js);
const catalog = {
  siteSettings: {
    title: "AfyaGold Distributors Kenya",
    tagline:
      "Livestock nutrition for Kenyan farms, families and wholesale partners.",
    contacts: [
      {
        label: "WhatsApp / call",
        display: "+254 729 946 999",
        tel: "+254729946999",
        whatsappDigits: "254729946999",
      },
      {
        label: "WhatsApp / call",
        display: "+254 739 083 506",
        tel: "+254739083506",
        whatsappDigits: "254739083506",
      },
    ],
  },
  products,
};
fs.writeFileSync("scripts/catalog-seed.json", JSON.stringify(catalog, null, 2));
console.log("products", products.length);
