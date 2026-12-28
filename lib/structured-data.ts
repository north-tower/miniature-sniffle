import type { Product, SiteContact } from "@/lib/products";
import { absoluteUrl, SITE_LOGO_PATH, SITE_NAME, SITE_SHORT_NAME } from "@/lib/site";

export function organizationJsonLd(contacts: SiteContact[]) {
  const telephone = contacts[0]?.tel;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: SITE_SHORT_NAME,
    url: absoluteUrl("/"),
    logo: absoluteUrl(SITE_LOGO_PATH),
    areaServed: {
      "@type": "Country",
      name: "Kenya",
    },
    ...(telephone
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            telephone,
            contactType: "customer service",
            availableLanguage: ["en", "sw"],
          },
        }
      : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: absoluteUrl("/"),
    inLanguage: "en-KE",
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(SITE_LOGO_PATH),
      },
    },
  };
}

export function productJsonLd(product: Product) {
  const url = absoluteUrl(`/products/${product.id}`);
  const images = product.images.map((image) =>
    image.src.startsWith("http") ? image.src : absoluteUrl(image.src),
  );

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.blurb,
    brand: {
      "@type": "Brand",
      name: SITE_SHORT_NAME,
    },
    image: images,
    url,
    category: "Livestock nutrition",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function itemListJsonLd(products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "AfyaGold livestock nutrition range",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/products/${product.id}`),
      name: product.name,
    })),
  };
}
