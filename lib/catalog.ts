import { sanityFetch } from "@/sanity/lib/live";
import {
  PRODUCT_BY_SLUG_QUERY,
  PRODUCTS_QUERY,
  SITE_SETTINGS_QUERY,
} from "@/sanity/lib/queries";
import {
  products as fallbackProducts,
  siteContacts as fallbackContacts,
  type Product,
  type ProductImage,
  type SiteContact,
} from "@/lib/products";

type SanityImage = { alt?: string | null; asset?: { url?: string | null } | null };
type SanityPackPhoto = { src?: string | null; alt?: string | null };

export type SanityProduct = {
  _id: string;
  name: string | null;
  slug: string | null;
  variant: Product["variant"] | null;
  eyebrow: string | null;
  blurb: string | null;
  sizes: string[] | null;
  askText: string | null;
  aboutText: string | null;
  images: SanityImage[] | null;
  packPhotos: SanityPackPhoto[] | null;
  intro: string[] | null;
  benefits: string[] | null;
  bestFor: string | null;
};

const logoFallback: ProductImage = {
  src: "/assets/afyagold-logo.jpeg",
  alt: "AfyaGold logo — pack photo coming soon",
};

function mapImages(doc: SanityProduct): ProductImage[] {
  const uploaded = (doc.images ?? [])
    .map((image) => {
      const src = image.asset?.url;
      if (!src) return null;
      return { src, alt: image.alt || doc.name || "AfyaGold product" };
    })
    .filter((image): image is ProductImage => image !== null);

  if (uploaded.length) return uploaded;

  const pack = (doc.packPhotos ?? [])
    .map((photo) => {
      if (!photo.src) return null;
      return { src: photo.src, alt: photo.alt || doc.name || "AfyaGold product" };
    })
    .filter((image): image is ProductImage => image !== null);

  return pack.length ? pack : [logoFallback];
}

export function mapSanityProduct(doc: SanityProduct): Product | null {
  if (!doc.slug || !doc.name) return null;
  const variant = doc.variant ?? "range";
  return {
    id: doc.slug,
    name: doc.name,
    variant,
    eyebrow: doc.eyebrow ?? "",
    blurb: doc.blurb ?? "",
    sizes: doc.sizes ?? [],
    askText: doc.askText ?? `Hello AfyaGold, I'm interested in ${doc.name}.`,
    aboutText: doc.aboutText ?? `Hello AfyaGold, please tell me about ${doc.name}.`,
    images: mapImages(doc),
    detail: {
      intro: doc.intro ?? [],
      benefits: doc.benefits ?? [],
      bestFor: doc.bestFor ?? "",
    },
  };
}

export async function getProducts(): Promise<Product[]> {
  try {
    const { data } = await sanityFetch({ query: PRODUCTS_QUERY });
    const docs = (data ?? []) as SanityProduct[];
    const mapped = docs
      .map((doc) => mapSanityProduct(doc))
      .filter((product): product is Product => product !== null);
    return mapped.length ? mapped : fallbackProducts;
  } catch {
    return fallbackProducts;
  }
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  try {
    const { data } = await sanityFetch({
      query: PRODUCT_BY_SLUG_QUERY,
      params: { slug },
    });
    if (data) {
      const mapped = mapSanityProduct(data as SanityProduct);
      if (mapped) return mapped;
    }
  } catch {
    // use local catalogue
  }
  return fallbackProducts.find((product) => product.id === slug);
}

export async function getSiteContacts(): Promise<SiteContact[]> {
  try {
    const { data } = await sanityFetch({ query: SITE_SETTINGS_QUERY });
    const settings = data as { contacts?: Array<Partial<SiteContact> | null> } | null;
    const contacts = settings?.contacts?.filter(
      (contact): contact is SiteContact =>
        Boolean(contact?.display && contact?.tel && contact?.whatsappDigits),
    );
    return contacts?.length ? contacts : fallbackContacts;
  } catch {
    return fallbackContacts;
  }
}

export function primaryWhatsappHref(contacts: SiteContact[]): string {
  const number = contacts[0]?.whatsappDigits ?? fallbackContacts[0].whatsappDigits;
  return `https://wa.me/${number}?text=Hello%20AfyaGold%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20products.`;
}
