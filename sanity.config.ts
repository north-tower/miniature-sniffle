"use client";

import { EarthGlobeIcon } from "@sanity/icons/EarthGlobe";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { resolve } from "./sanity/presentation/resolve";
import { schema } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

export default defineConfig({
  basePath: "/studio",
  projectId,
  dataset,
  title: "AfyaGold Studio",
  subtitle: "Site content",
  icon: EarthGlobeIcon,
  schema,
  plugins: [
    structureTool({
      structure,
      title: "Content",
    }),
    presentationTool({
      resolve,
      previewUrl: {
        initial:
          process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
        previewMode: {
          enable: "/api/draft-mode/enable",
        },
      },
      allowOrigins: ["http://localhost:*", "http://127.0.0.1:*"],
    }),
    visionTool({
      defaultApiVersion: apiVersion,
      title: "GROQ",
    }),
  ],
});
