import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, studioUrl } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  stega: {
    studioUrl: studioUrl || "/studio",
  },
});

/** Authenticated published reads. `defineLive` omits the token for published
 *  perspective, which returns nothing from a private dataset. */
export const publishedClient = client.withConfig({
  token: process.env.SANITY_VIEWER_TOKEN,
  useCdn: false,
  perspective: "published",
  stega: false,
});
