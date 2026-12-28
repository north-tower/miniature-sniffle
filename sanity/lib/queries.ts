import { defineQuery } from "next-sanity";

export const PRODUCTS_QUERY = defineQuery(`
  *[_type == "product"] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    variant,
    eyebrow,
    blurb,
    sizes,
    askText,
    aboutText,
    images[] {
      alt,
      asset->{ url }
    },
    packPhotos[] { src, alt },
    intro,
    benefits,
    bestFor
  }
`);

export const PRODUCT_BY_SLUG_QUERY = defineQuery(`
  *[_type == "product" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    variant,
    eyebrow,
    blurb,
    sizes,
    askText,
    aboutText,
    images[] {
      alt,
      asset->{ url }
    },
    packPhotos[] { src, alt },
    intro,
    benefits,
    bestFor
  }
`);

const heroImageProjection = `
  alt,
  hotspot,
  crop,
  asset->{
    _id,
    url,
    metadata { lqip, dimensions { width, height } }
  }
`;

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0] {
    title,
    tagline,
    hero {
      sceneImage { ${heroImageProjection} },
      packImage { ${heroImageProjection} },
      featuredImage { ${heroImageProjection} },
      featuredTitle,
      featuredHref
    },
    about {
      eyebrow,
      heading,
      paragraphs,
      ctaLabel,
      photo { ${heroImageProjection} }
    },
    contacts[] { label, display, tel, whatsappDigits }
  }
`);
