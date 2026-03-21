import { z } from "zod";

export const HighLightSchema = z.object({
  id: z.string().uuid(),
  cover_image_url: z.string().url(),
  title: z.string().max(20),
  created_at: z.string().optional(),
})

export type Highlight = z.infer<typeof HighLightSchema>;