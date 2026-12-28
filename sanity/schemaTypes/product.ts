import { PackageIcon } from "@sanity/icons/Package";
import { defineArrayMember, defineField, defineType } from "sanity";

export const product = defineType({
  name: "product",
  type: "document",
  icon: PackageIcon,
  fields: [
    defineField({
      name: "name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "variant",
      type: "string",
      options: {
        list: [
          { title: "Mix", value: "mix" },
          { title: "Supalick", value: "supalick" },
          { title: "Range", value: "range" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "eyebrow",
      type: "string",
    }),
    defineField({
      name: "blurb",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "sizes",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "askText",
      type: "text",
      rows: 2,
      description: "WhatsApp message when the visitor asks about this product.",
    }),
    defineField({
      name: "aboutText",
      type: "text",
      rows: 2,
      description: "WhatsApp message when the visitor wants more information.",
    }),
    defineField({
      name: "images",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              type: "string",
              title: "Alternative text",
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "packPhotos",
      type: "array",
      description: "Site-relative paths such as /assets/photo.jpeg when not using uploaded images.",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "src",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "alt",
              type: "string",
              title: "Alternative text",
            }),
          ],
          preview: { select: { title: "src", subtitle: "alt" } },
        }),
      ],
    }),
    defineField({
      name: "intro",
      type: "array",
      of: [defineArrayMember({ type: "text" })],
      description: "Lead paragraphs on the product detail page.",
    }),
    defineField({
      name: "benefits",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "bestFor",
      type: "string",
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "eyebrow", media: "images.0" },
  },
});
