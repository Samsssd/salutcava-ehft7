import { z } from "zod";

export const CandidateInsertSchema = z.object({
  name: z.string(),
  cv_url: z.string().url().nullable().optional(),
  position: z.string(),
});

export const CandidateUpdateSchema = z.object({
  name: z.string().optional(),
  cv_url: z.string().url().nullable().optional(),
  position: z.string().optional(),
});

export type CandidateInsert = z.infer<typeof CandidateInsertSchema>;
export type CandidateUpdate = z.infer<typeof CandidateUpdateSchema>;
