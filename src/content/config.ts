import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    // Display
    title: z.string(),
    summary: z.string(),                // one-line for tile and detail page header
    tagline: z.string().optional(),     // optional subtitle shown under the summary on the detail page
    order: z.number(),                  // controls homepage tile order (1, 2, 3, ...)
    tile_tags: z.array(z.string()),     // small tags shown on the tile (e.g. ["SystemVerilog", "130nm", "Innovus"])
    teaser: z.string().optional(),      // path to a thumbnail image shown on the homepage tile

    // Metadata on the detail page
    category: z.enum([
      'Chip Design',
      'System Level Design',
      'Other',
    ]),                                 // top-level grouping on the homepage
    subcategory: z.string().optional(), // specific discipline, e.g. "Digital ASIC", "Embedded System"
    status: z.string(),                 // e.g. "Completed Dec 2025 · UC Berkeley EECS 251B · Team of 2"
    stack: z.array(z.string()),         // full stack list shown on detail page

    // Links
    report_pdf: z.string().optional(),  // path to PDF in /public, e.g. "/reports/ethernet-tx.pdf"
    github_url: z.string().optional(),
    other_links: z.array(z.object({
      label: z.string(),
      url: z.string(),
    })).optional(),

    // Optional: hide from homepage while keeping the page draftable
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
