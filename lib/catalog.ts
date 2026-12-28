import { stegaClean } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url";
import { publishedClient } from "@/sanity/lib/client";
import { sanityFetch } from "@/sanity/lib/live";
import { urlFor } from "@/sanity/lib/image";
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

function asVariant(value: string | null): Product["variant"] {
  const cleaned = stegaClean(value ?? "range");
  if (cleaned === "mix" || cleaned === "supalick" || cleaned === "range") {
    return cleaned;
  }
  return "range";
}

export function mapSanityProduct(doc: SanityProduct): Product | null {
  const slug = stegaClean(doc.slug ?? "");
  if (!slug || !doc.name) return null;
  return {
    id: slug,
    name: doc.name,
    variant: asVariant(doc.variant),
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

type FetchOptions = { stega?: boolean };

async function fetchPublished<T>(
  query: typeof PRODUCTS_QUERY | typeof PRODUCT_BY_SLUG_QUERY | typeof SITE_SETTINGS_QUERY,
  params: Record<string, unknown> = {},
  options: FetchOptions = {},
): Promise<T | null> {
  if (options.stega) {
    const { data } = await sanityFetch({ query, params, stega: true });
    return (data ?? null) as T | null;
  }
  return publishedClient.fetch<T>(query, params);
}

export async function getProducts(options: FetchOptions = {}): Promise<Product[]> {
  try {
    const data = await fetchPublished<SanityProduct[]>(PRODUCTS_QUERY, {}, options);
    const docs = data ?? [];
    const mapped = docs
      .map((doc) => mapSanityProduct(doc))
      .filter((product): product is Product => product !== null);
    return mapped.length ? mapped : fallbackProducts;
  } catch {
    return fallbackProducts;
  }
}

export async function getProduct(
  slug: string,
  options: FetchOptions = {},
): Promise<Product | undefined> {
  try {
    const data = await fetchPublished<SanityProduct | null>(
      PRODUCT_BY_SLUG_QUERY,
      { slug: stegaClean(slug) },
      options,
    );
    if (data) {
      const mapped = mapSanityProduct(data);
      if (mapped) return mapped;
    }
  } catch {
    // use local catalogue
  }
  return fallbackProducts.find((product) => product.id === slug);
}

type SanityHeroImage = {
  alt?: string | null;
  hotspot?: unknown;
  crop?: unknown;
  asset?: { _id?: string | null; url?: string | null } | null;
};

export type HeroMedia = {
  sceneSrc: string;
  sceneAlt: string;
  packSrc: string;
  packAlt: string;
  featuredSrc: string;
  featuredAlt: string;
  featuredTitle: string;
  featuredHref: string;
};

const heroFallbacks: HeroMedia = {
  sceneSrc: "/assets/stocklick-cow.jpg",
  sceneAlt: "",
  packSrc: "/assets/afyagold-cattle-feed-sack.png",
  packAlt: "AfyaGold Mara Nyama cattle feed fattener",
  featuredSrc: "/assets/maziwa-mix-20kg-buckets.jpeg",
  featuredAlt: "",
  featuredTitle: "High Phosphorus",
  featuredHref: "/products/high-phosphorus",
};

function sanityImageUrl(image: SanityHeroImage | null | undefined, width: number): string | null {
  if (!image?.asset?._id && !image?.asset?.url) return null;
  try {
    return urlFor(image as SanityImageSource).width(width).fit("max").url();
  } catch {
    return image.asset?.url ?? null;
  }
}

export async function getHeroMedia(): Promise<HeroMedia> {
  try {
    const data = await fetchPublished<{
      hero?: {
        sceneImage?: SanityHeroImage | null;
        packImage?: SanityHeroImage | null;
        featuredImage?: SanityHeroImage | null;
        featuredTitle?: string | null;
        featuredHref?: string | null;
      } | null;
    } | null>(SITE_SETTINGS_QUERY);
    const hero = data?.hero;

    return {
      sceneSrc: sanityImageUrl(hero?.sceneImage, 1600) ?? heroFallbacks.sceneSrc,
      sceneAlt: stegaClean(hero?.sceneImage?.alt ?? heroFallbacks.sceneAlt),
      packSrc: sanityImageUrl(hero?.packImage, 900) ?? heroFallbacks.packSrc,
      packAlt: stegaClean(hero?.packImage?.alt ?? heroFallbacks.packAlt),
      featuredSrc: sanityImageUrl(hero?.featuredImage, 192) ?? heroFallbacks.featuredSrc,
      featuredAlt: stegaClean(hero?.featuredImage?.alt ?? heroFallbacks.featuredAlt),
      featuredTitle: stegaClean(hero?.featuredTitle ?? "") || heroFallbacks.featuredTitle,
      featuredHref: stegaClean(hero?.featuredHref ?? "") || heroFallbacks.featuredHref,
    };
  } catch {
    return heroFallbacks;
  }
}

export type AboutContent = {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  ctaLabel: string;
  photoSrc: string;
  photoAlt: string;
};

const aboutFallbacks: AboutContent = {
  eyebrow: "About us",
  heading: "Rooted in everyday farm life.",
  paragraphs: [
    "AfyaGold is distributed by Max Yield Gold, bringing dairy and livestock mineral supplements to farmers, families and businesses across Kenya.",
    "From small-scale dairy keepers to wholesale retailers, our products are made for the people who show up every day for their animals. We are easy to reach — a WhatsApp message is all it takes.",
  ],
  ctaLabel: "Ask us anything",
  photoSrc: "/assets/maziwa-mix-field.jpg",
  photoAlt: "AfyaGold High Phosphorus dairy mineral bucket on a farm crate",
};

export async function getAboutContent(): Promise<AboutContent> {
  try {
    const data = await fetchPublished<{
      about?: {
        eyebrow?: string | null;
        heading?: string | null;
        paragraphs?: Array<string | null> | null;
        ctaLabel?: string | null;
        photo?: SanityHeroImage | null;
      } | null;
    } | null>(SITE_SETTINGS_QUERY);
    const about = data?.about;

    const paragraphs = (about?.paragraphs ?? [])
      .map((paragraph) => stegaClean(paragraph ?? "").trim())
      .filter(Boolean);

    return {
      eyebrow: stegaClean(about?.eyebrow ?? "") || aboutFallbacks.eyebrow,
      heading: stegaClean(about?.heading ?? "") || aboutFallbacks.heading,
      paragraphs: paragraphs.length ? paragraphs : aboutFallbacks.paragraphs,
      ctaLabel: stegaClean(about?.ctaLabel ?? "") || aboutFallbacks.ctaLabel,
      photoSrc: sanityImageUrl(about?.photo, 1400) ?? aboutFallbacks.photoSrc,
      photoAlt: stegaClean(about?.photo?.alt ?? "") || aboutFallbacks.photoAlt,
    };
  } catch {
    return aboutFallbacks;
  }
}

export async function getSiteContacts(): Promise<SiteContact[]> {
  try {
    const settings = await fetchPublished<{
      contacts?: Array<Partial<SiteContact> | null>;
    } | null>(SITE_SETTINGS_QUERY);
    const contacts = settings?.contacts
      ?.map((contact) =>
        contact
          ? {
              label: contact.label ?? "WhatsApp / call",
              display: contact.display ?? "",
              tel: stegaClean(contact.tel ?? ""),
              whatsappDigits: stegaClean(contact.whatsappDigits ?? ""),
            }
          : null,
      )
      .filter(
        (contact): contact is SiteContact =>
          Boolean(contact?.display && contact.tel && contact.whatsappDigits),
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
