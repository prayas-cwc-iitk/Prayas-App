import { z } from "zod";
export const noteInput = z.strictObject({
  title: z.string().trim().min(1).max(100),
  content: z.string().trim().min(1).max(1000),
});
export type NoteInput = z.infer<typeof noteInput>;
