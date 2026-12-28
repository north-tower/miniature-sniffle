export type SiteContact = {
  label: string;
  display: string;
  tel: string;
  whatsappDigits: string;
};

export const siteContacts: SiteContact[] = [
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
];

export const whatsappNumber = siteContacts[0].whatsappDigits;
export const whatsappHref = `https://wa.me/${whatsappNumber}?text=Hello%20AfyaGold%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20products.`;

export function contactWhatsappHref(contact: SiteContact): string {
  return `https://wa.me/${contact.whatsappDigits}?text=Hello%20AfyaGold%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20products.`;
}

export type ProductImage = { src: string; alt: string };

export type ProductDetail = {
  /** Lead paragraphs for the product detail page. */
  intro: string[];
  /** Short benefit bullets, kept consistent with the label and catalogue. */
  benefits: string[];
  /** One-line audience summary, e.g. "Dairy cattle". */
  bestFor: string;
};

export type Product = {
  id: string;
  name: string;
  variant: "mix" | "supalick" | "range";
  eyebrow: string;
  blurb: string;
  sizes: string[];
  askText: string;
  aboutText: string;
  images: ProductImage[];
  detail: ProductDetail;
};

const logoFallback: ProductImage = {
  src: "/assets/afyagold-logo.jpeg",
  alt: "AfyaGold logo — pack photo coming soon",
};

export const products: Product[] = [
  {
    id: "high-phosphorus",
    name: "High Phosphorus",
    variant: "mix",
    eyebrow: "Dairy Range",
    blurb: "High-phosphorus dairy mineral supplement for high-yielding cattle.",
    sizes: ["1 kg", "2 kg", "5 kg", "10 kg", "20 kg"],
    askText: "Hello AfyaGold, I'm interested in High Phosphorus.",
    aboutText: "Hello AfyaGold, please tell me about High Phosphorus.",
    images: [
      { src: "/assets/maziwa-mix-20kg-buckets.jpeg", alt: "AfyaGold High Phosphorus Maziwa Mix 20 kg buckets" },
    ],
    detail: {
      intro: [
        "High Phosphorus is AfyaGold's dairy mineral supplement, labelled as Maziwa Mix on the pack. It is blended for high-yielding dairy cattle when routine feeds may not cover phosphorus and other minerals a milking herd draws on.",
        "Ask the team how High Phosphorus fits your feeding programme, and about current pricing across the pack sizes.",
      ],
      benefits: [
        "Mineral supplementation formulated for dairy cattle",
        "High phosphorus for milking herds",
        "Simple to offer alongside your regular feeding routine",
        "Packs from 1 kg through 20 kg",
      ],
      bestFor: "Dairy cattle",
    },
  },
  {
    id: "stocklick",
    name: "Stocklick",
    variant: "supalick",
    eyebrow: "Livestock Range",
    blurb: "All-purpose mineral lick for cattle, goats, sheep and other livestock.",
    sizes: ["1 kg", "2 kg", "5 kg", "10 kg", "20 kg", "50 kg"],
    askText: "Hello AfyaGold, I'm interested in Stocklick (all purpose).",
    aboutText: "Hello AfyaGold, please tell me about Stocklick.",
    images: [
      { src: "/assets/supalick-5kg-bag.jpeg", alt: "AfyaGold all-purpose Stocklick bag for speedy growth" },
      { src: "/assets/supalick-10kg-bag.jpeg", alt: "AfyaGold Stocklick 10 kg bag with dry molasses" },
      { src: "/assets/supalick-bags.jpeg", alt: "Stacked AfyaGold Stocklick bags ready for sale" },
      { src: "/assets/stocklick-blocks.jpeg", alt: "AfyaGold All Purpose Stocklick mineral blocks" },
    ],
    detail: {
      intro: [
        "Stocklick is AfyaGold's all-purpose mineral lick for everyday livestock keeping. On some packs it is labelled Supalick — same all-purpose range for cattle, goats, sheep and more.",
        "Ask the team about pack sizes from 1 kg to 50 kg, current pricing, and how Stocklick sits alongside your other AfyaGold products.",
      ],
      benefits: [
        "All-purpose mineral lick for mixed herds",
        "Supports growth, immunity, bones and digestion",
        "Fits cattle, goats, sheep and other livestock",
        "Packs from 1 kg through 50 kg",
      ],
      bestFor: "All livestock",
    },
  },
  {
    id: "dcp",
    name: "DCP",
    variant: "range",
    eyebrow: "Minerals",
    blurb: "Feed-grade dicalcium phosphate — a source of calcium and phosphorus.",
    sizes: ["250 g", "500 g"],
    askText: "Hello AfyaGold, I'm interested in DCP.",
    aboutText: "Hello AfyaGold, please tell me about DCP.",
    images: [
      { src: "/assets/dcp-feed-grade.jpeg", alt: "AfyaGold DCP dicalcium phosphate 18% feed grade" },
    ],
    detail: {
      intro: [
        "DCP (dicalcium phosphate) is AfyaGold's feed-grade source of calcium and phosphorus for balanced nutrition. Mix into daily feed as advised for your animals.",
        "Ask the team about the 250 g and 500 g packs, and about current pricing.",
      ],
      benefits: [
        "Supports strong bones and teeth",
        "Helps keep calcium and phosphorus in balance",
        "Suitable to ask about for cattle, goats, sheep and poultry",
        "Packs of 250 g and 500 g",
      ],
      bestFor: "Cattle, goats, sheep and poultry",
    },
  },
  {
    id: "udder-booster",
    name: "Udder Booster",
    variant: "mix",
    eyebrow: "Dairy Range",
    blurb: "Dairy formula for milk production and udder health.",
    sizes: ["250 g", "500 g", "1 kg"],
    askText: "Hello AfyaGold, I'm interested in Udder Booster.",
    aboutText: "Hello AfyaGold, please tell me about Udder Booster.",
    images: [
      { src: "/assets/udder-booster.jpeg", alt: "AfyaGold Udder Booster pack for premium milk production" },
    ],
    detail: {
      intro: [
        "Udder Booster is AfyaGold's dairy formula for farmers who want to support milk production and udder health. It is for animal use only.",
        "Ask the team how Udder Booster sits with High Phosphorus or Milk Booster on your farm, and about the 250 g, 500 g and 1 kg packs.",
      ],
      benefits: [
        "Supports milk production",
        "Made with udder health in mind",
        "Includes minerals and vitamins used in dairy programmes",
        "Packs of 250 g, 500 g and 1 kg",
      ],
      bestFor: "Dairy cattle",
    },
  },
  {
    id: "milk-booster",
    name: "Milk Booster",
    variant: "mix",
    eyebrow: "Dairy Range",
    blurb: "Dairy mineral mix to support milk yield, quality and reproduction.",
    sizes: ["1 kg", "2 kg", "5 kg"],
    askText: "Hello AfyaGold, I'm interested in Milk Booster.",
    aboutText: "Hello AfyaGold, please tell me about Milk Booster.",
    images: [
      { src: "/assets/milk-booster.jpeg", alt: "AfyaGold Milk Booster dairy mineral mix" },
    ],
    detail: {
      intro: [
        "Milk Booster is AfyaGold's dairy mineral mix for farms looking after milk yield, milk quality and reproductive condition.",
        "Ask the team how it fits your feeding programme, and about the 1 kg, 2 kg and 5 kg packs.",
      ],
      benefits: [
        "Supports milk yield and quality",
        "Helps with mineral and nutrient replenishment",
        "Made for everyday dairy feeding",
        "Packs of 1 kg, 2 kg and 5 kg",
      ],
      bestFor: "Dairy cattle",
    },
  },
  {
    id: "nyama",
    name: "Nyama Fattener",
    variant: "supalick",
    eyebrow: "Cattle Feed",
    blurb: "AfyaGold Mara Nyama cattle feed for finishing and condition.",
    sizes: ["5 kg", "10 kg", "20 kg", "50 kg"],
    askText: "Hello AfyaGold, I'm interested in Nyama (fattener).",
    aboutText: "Hello AfyaGold, please tell me about Nyama Fattener.",
    images: [
      { src: "/assets/afyagold-cattle-feed-sack.png", alt: "AfyaGold Mara Nyama cattle feed fattener 20 kg bag" },
    ],
    detail: {
      intro: [
        "Nyama Fattener is AfyaGold's cattle feed for animals being finished for condition. On the bag it is labelled Mara Nyama Cattle Feed Fattener.",
        "Ask the team about supplying Nyama, how it sits with mineral supplements, and about packs from 5 kg to 50 kg.",
      ],
      benefits: [
        "Cattle feed formulated as a fattener",
        "Fits finishing programmes",
        "Available to ask about for retail and stocking",
        "Packs of 5 kg, 10 kg, 20 kg and 50 kg",
      ],
      bestFor: "Finishing cattle",
    },
  },
  {
    id: "dry-cow",
    name: "Dry Cow",
    variant: "mix",
    eyebrow: "Dairy Range",
    blurb: "Mineral mix for cows in the dry period, before calving.",
    sizes: ["1 kg", "2 kg", "5 kg"],
    askText: "Hello AfyaGold, I'm interested in Dry Cow.",
    aboutText: "Hello AfyaGold, please tell me about Dry Cow.",
    images: [logoFallback],
    detail: {
      intro: [
        "Dry Cow is AfyaGold's mineral mix for dairy cows in the dry period. Ask the team how it fits the weeks before calving, and how it sits with High Phosphorus once the cow is milking again.",
        "Packs of 1 kg, 2 kg and 5 kg. Ask about current pricing on WhatsApp.",
      ],
      benefits: [
        "Made for the dry period",
        "Fits dairy feeding programmes",
        "Ask about use before calving",
        "Packs of 1 kg, 2 kg and 5 kg",
      ],
      bestFor: "Dry dairy cows",
    },
  },
  {
    id: "mineral-block",
    name: "Mineral Block",
    variant: "range",
    eyebrow: "Livestock Range",
    blurb: "Mineral lick block for everyday livestock keeping.",
    sizes: ["2 kg", "5 kg"],
    askText: "Hello AfyaGold, I'm interested in Mineral Block.",
    aboutText: "Hello AfyaGold, please tell me about Mineral Block.",
    images: [logoFallback],
    detail: {
      intro: [
        "Mineral Block is AfyaGold's lick block for mixed livestock. Offer it as a simple way to keep minerals in reach on the farm.",
        "Ask the team about the 2 kg and 5 kg blocks, and about current pricing.",
      ],
      benefits: [
        "Convenient lick block for the farm",
        "Fits mixed livestock keeping",
        "Ask about use alongside Stocklick or High Phosphorus",
        "Packs of 2 kg and 5 kg",
      ],
      bestFor: "All livestock",
    },
  },
  {
    id: "maziwa-block",
    name: "Maziwa Block",
    variant: "mix",
    eyebrow: "Dairy Range",
    blurb: "Premium Maziwa Mix mineral block for dairy cattle.",
    sizes: ["2 kg", "5 kg"],
    askText: "Hello AfyaGold, I'm interested in Maziwa Block.",
    aboutText: "Hello AfyaGold, please tell me about Maziwa Block.",
    images: [
      { src: "/assets/maziwa-mix-2kg-blocks.jpeg", alt: "AfyaGold Premium Maziwa Mix 2 kg dairy mineral blocks" },
      { src: "/assets/maziwa-mix-2kg-stack.jpeg", alt: "Stacked AfyaGold Maziwa Block 2 kg packs" },
    ],
    detail: {
      intro: [
        "Maziwa Block is AfyaGold's dairy mineral block, labelled Premium Maziwa Mix on the pack. It is made for dairy cattle that need minerals in a lick-block form.",
        "Ask the team about the 2 kg and 5 kg blocks, and how Maziwa Block sits with High Phosphorus on your farm.",
      ],
      benefits: [
        "Dairy mineral block for milking cattle",
        "Convenient lick form for the farm",
        "Ask about use alongside High Phosphorus",
        "Packs of 2 kg and 5 kg",
      ],
      bestFor: "Dairy cattle",
    },
  },
  {
    id: "magadi",
    name: "Magadi",
    variant: "range",
    eyebrow: "Livestock Range",
    blurb: "AfyaGold Magadi for everyday livestock feeding.",
    sizes: ["5 kg", "10 kg", "20 kg"],
    askText: "Hello AfyaGold, I'm interested in Magadi.",
    aboutText: "Hello AfyaGold, please tell me about Magadi.",
    images: [logoFallback],
    detail: {
      intro: [
        "Magadi is part of the AfyaGold livestock range. Ask the team how it fits your feeding programme, and about supplying it as a retailer or stockist.",
        "Packs of 5 kg, 10 kg and 20 kg. Ask about current pricing on WhatsApp.",
      ],
      benefits: [
        "Fits everyday livestock keeping",
        "Available to ask about for farm and wholesale use",
        "Ask the team how it sits with your other AfyaGold products",
        "Packs of 5 kg, 10 kg and 20 kg",
      ],
      bestFor: "Livestock feeding",
    },
  },
  {
    id: "joto",
    name: "Joto",
    variant: "range",
    eyebrow: "Livestock Range",
    blurb: "AfyaGold Joto mineral mix for animal feeding.",
    sizes: ["1 kg", "2 kg", "5 kg"],
    askText: "Hello AfyaGold, I'm interested in Joto.",
    aboutText: "Hello AfyaGold, please tell me about Joto.",
    images: [
      { src: "/assets/joto-5kg.jpeg", alt: "AfyaGold Joto 5 kg bucket" },
      { src: "/assets/joto-bucket.jpeg", alt: "AfyaGold Joto bucket label close-up" },
    ],
    detail: {
      intro: [
        "Joto is part of the AfyaGold livestock range, packed for everyday animal feeding. Ask the team how it fits your herd.",
        "Retailers and stockists can enquire about the 1 kg, 2 kg and 5 kg packs and current pricing on WhatsApp.",
      ],
      benefits: [
        "Formulated for animal feeding",
        "Fits mixed livestock keeping",
        "Available to ask about for retail and wholesale stocking",
        "Packs of 1 kg, 2 kg and 5 kg",
      ],
      bestFor: "Livestock feeding",
    },
  },
];

export const extraInquiryInterests = ["Wholesale / bulk", "General product enquiry"] as const;

export const inquiryProductValues = [
  products[0].name,
  ...products.slice(1).map(product => product.name),
  ...extraInquiryInterests,
] as [string, ...string[]];

export const heroImage: ProductImage = {
  src: "/assets/hero-dairy-supplement.png",
  alt: "AfyaGold High Phosphorus Maziwa Mix campaign poster: dairy cattle, mineral buckets and pack sizes for Kenyan farms",
};

export function formatPackSizes(sizes: string[]): string {
  return sizes.join(" · ");
}

export function whatsappLink(message: string, digits = whatsappNumber): string {
  const href = `https://wa.me/${digits}?text=Hello%20AfyaGold%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20products.`;
  return `${href}&text=${encodeURIComponent(message)}`;
}

/** Detail-page lookup: every product's detail page lives at /products/:id. */
export function getProductById(slug: string): Product | undefined {
  return products.find(product => product.id === slug);
}
