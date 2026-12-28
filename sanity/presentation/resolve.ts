import {
  defineDocuments,
  defineLocations,
  type PresentationPluginOptions,
} from "sanity/presentation";

export const resolve: PresentationPluginOptions["resolve"] = {
  mainDocuments: defineDocuments([
    {
      route: "/",
      filter: `_type == "siteSettings"`,
    },
    {
      route: "/products/:slug",
      filter: `_type == "product" && slug.current == $slug`,
    },
  ]),
  locations: {
    product: defineLocations({
      select: { title: "name", slug: "slug.current" },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.title || "Product",
            href: doc?.slug ? `/products/${doc.slug}` : "/products",
          },
          { title: "All products", href: "/products" },
          { title: "Home", href: "/#products" },
        ],
      }),
    }),
    siteSettings: defineLocations({
      message: "Used in the header, footer and contact details on every page",
      tone: "caution",
    }),
  },
};
