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
