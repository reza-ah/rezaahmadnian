import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { schemaTypes } from "./src/sanity/schemas";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() || "";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production";

/**
 * Embedded Sanity Studio, served at /studio.
 * When NEXT_PUBLIC_SANITY_PROJECT_ID is not set, the /studio page shows
 * setup instructions instead of mounting the Studio.
 */
export default defineConfig({
  name: "rezaahmadnian",
  title: "Reza Ahmadnian — Portfolio",
  projectId: projectId || "placeholder",
  dataset,
  basePath: "/studio",
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
});
