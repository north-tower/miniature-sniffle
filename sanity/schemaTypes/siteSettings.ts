import { CogIcon } from "@sanity/icons/Cog";
import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  type: "document",
  icon: CogIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tagline",
      type: "string",
    }),
    defineField({
      name: "hero",
      type: "object",
      description: "Images on the home hero. Leave empty to keep the site defaults.",
      fields: [
        defineField({
          name: "sceneImage",
          type: "image",
          title: "Scene photo",
          description: "The farm or livestock photo behind the pack.",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              type: "string",
              title: "Alternative text",
            }),
          ],
        }),
        defineField({
          name: "packImage",
          type: "image",
          title: "Pack overlay",
          description: "Product sack or pack shown over the scene. PNG with a transparent background works best.",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              type: "string",
              title: "Alternative text",
            }),
          ],
        }),
        defineField({
          name: "featuredImage",
          type: "image",
          title: "Featured product thumbnail",
          description: "Small photo on the featured product chip.",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              type: "string",
              title: "Alternative text",
            }),
          ],
        }),
        defineField({
          name: "featuredTitle",
          type: "string",
          description: "Label on the featured chip, e.g. High Phosphorus.",
        }),
        defineField({
          name: "featuredHref",
          type: "string",
          description: "Link for the featured chip, e.g. /products/high-phosphorus.",
        }),
      ],
    }),
    defineField({
      name: "about",
      type: "object",
      description: "Home About us section. Leave empty to keep the site defaults.",
      fields: [
        defineField({
          name: "eyebrow",
          type: "string",
        }),
        defineField({
          name: "heading",
          type: "string",
        }),
        defineField({
          name: "paragraphs",
          type: "array",
          of: [defineArrayMember({ type: "text", rows: 4 })],
        }),
        defineField({
          name: "ctaLabel",
          type: "string",
          title: "Link label",
        }),
        defineField({
          name: "photo",
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              type: "string",
              title: "Alternative text",
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "contacts",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({
              name: "display",
              type: "string",
              description: "Shown on the site, e.g. +254 729 946 999",
            }),
            defineField({
              name: "tel",
              type: "string",
              description: "tel: link, e.g. +254729946999",
            }),
            defineField({
              name: "whatsappDigits",
              type: "string",
              description: "Digits only for wa.me, e.g. 254729946999",
            }),
          ],
          preview: {
            select: { title: "display", subtitle: "label" },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "title" },
  },
});
