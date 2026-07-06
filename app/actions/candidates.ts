"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { TABLES, type CandidatesRow } from "@/lib/supabase/tables";
import {
  CandidateInsertSchema,
  CandidateUpdateSchema,
} from "@/lib/schemas/candidate";

interface ActionSuccess<T> {
  data: T;
  error: null;
}

interface ActionError {
  data: null;
  error: string;
}

type ActionResponse<T> = ActionSuccess<T> | ActionError;

export async function createCandidate(
  formData: FormData
): Promise<ActionResponse<CandidatesRow>> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { data: null, error: "Non authentifié" };
  }

  const raw = Object.fromEntries(formData.entries());
  const input = {
    name: raw.name as string,
    cv_url: (raw.cv_url as string)?.trim() || null,
    position: raw.position as string,
  };

  const result = CandidateInsertSchema.safeParse(input);
  if (!result.success) {
    return {
      data: null,
      error: result.error.issues.map((i) => i.message).join(", "),
    };
  }

  const { data, error } = await supabase
    .from(TABLES.candidates)
    .insert({ ...result.data, user_id: user.id })
    .select()
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  revalidatePath("/candidates");
  return { data, error: null };
}

export async function updateCandidate(
  id: string,
  formData: FormData
): Promise<ActionResponse<CandidatesRow>> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { data: null, error: "Non authentifié" };
  }

  const raw = Object.fromEntries(formData.entries());
  const input = {
    name: raw.name as string,
    cv_url: (raw.cv_url as string)?.trim() || null,
    position: raw.position as string,
  };

  const result = CandidateUpdateSchema.safeParse(input);
  if (!result.success) {
    return {
      data: null,
      error: result.error.issues.map((i) => i.message).join(", "),
    };
  }

  const { data, error } = await supabase
    .from(TABLES.candidates)
    .update(result.data)
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  revalidatePath("/candidates");
  return { data, error: null };
}

export async function deleteCandidate(
  id: string
): Promise<ActionResponse<{ id: string }>> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { data: null, error: "Non authentifié" };
  }

  const { error } = await supabase
    .from(TABLES.candidates)
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    return { data: null, error: error.message };
  }

  revalidatePath("/candidates");
  return { data: { id }, error: null };
}
