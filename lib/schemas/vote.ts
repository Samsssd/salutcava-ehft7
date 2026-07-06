import { z } from "zod";

export const VoteInsertSchema = z.object({
  candidate_id: z.string().uuid(),
  value: z.number().int(),
});

export const VoteUpdateSchema = z.object({
  candidate_id: z.string().uuid().optional(),
  value: z.number().int().optional(),
});

export type VoteInsert = z.infer<typeof VoteInsertSchema>;
export type VoteUpdate = z.infer<typeof VoteUpdateSchema>;
