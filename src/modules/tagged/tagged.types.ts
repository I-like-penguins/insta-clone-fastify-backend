// tagged.types.ts
import { z } from 'zod';
export const TaggedPostSchema = z.object({
  id: z.string().uuid(),
  image_url: z.string().url(),
  caption: z.string().optional(),
  tagged_by_username: z.string(), // Der User, der markiert hat
  created_at: z.string(),
});
export type TaggedPost = z.infer<typeof TaggedPostSchema>;
