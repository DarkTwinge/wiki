import { defineContentConfig, defineCollection, z } from "@nuxt/content";

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: "page",
      source: "**",
      schema: z.object({
        // 'needs-review' = imported from the legacy (2007) wiki and possibly out of date.
        // Remove the field (or set to 'current') once a page has been verified.
        status: z.enum(["needs-review", "current"]).optional(),
        // Where the page's original content came from (legacy wiki archive link).
        source: z.string().optional(),
        // Menu order, lower first.
        sidebar_position: z.number().optional(),
      }),
    }),
  },
});
