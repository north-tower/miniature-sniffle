"use client";

import { EarthGlobeIcon } from "@sanity/icons/EarthGlobe";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./sanity/env";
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
    visionTool({
      defaultApiVersion: apiVersion,
      title: "GROQ",
    }),
  ],
});
