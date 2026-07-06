"use server";

import { createClient } from "@/lib/supabase/server";
import { TABLES, VotesRow } from "@/lib/supabase/tables";
import { VoteInsertSchema } from "@/lib/schemas/vote";
import { revalidatePath } from "next/cache";
import { z } from "zod";

export async function upsertVote(candidateId: string, value: number) {
  const parsed = VoteInsertSchema.safeParse({ candidate_id: candidateId, value });
  if (!parsed.success) {
    return { data: null, error: parsed.error.issues.map((i: z.ZodIssue) => i.message).join(", ") };
  }

  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) {
    return { data: null, error: "Vous devez être connecté pour voter." };
  }

  const { data: existingVote, error: fetchError } = await supabase
    .from(TABLES.votes)
    .select("*")
    .eq("candidate_id", candidateId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (fetchError) {
    return { data: null, error: fetchError.message };
  }

  if (existingVote) {
    const { data: updated, error: updateError } = await supabase
      .from(TABLES.votes)
      .update({ value })
      .eq("id", existingVote.id)
      .select()
      .single();
    if (updateError) {
      return { data: null, error: updateError.message };
    }
    revalidatePath("/candidates");
    revalidatePath(`/candidates/${candidateId}`);
    return { data: updated as VotesRow, error: null };
  }

  const { data: inserted, error: insertError } = await supabase
    .from(TABLES.votes)
    .insert({ candidate_id: candidateId, user_id: user.id, value })
    .select()
    .single();
  if (insertError) {
    return { data: null, error: insertError.message };
  }
  revalidatePath("/candidates");
  revalidatePath(`/candidates/${candidateId}`);
  return { data: inserted as VotesRow, error: null };
}
