import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TABLES, type CandidatesRow, type VotesRow } from "@/lib/supabase/tables";
import { CandidatesList, type CandidateWithScore } from "@/components/CandidatesList";

export default async function CandidatesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const [{ data: rawCandidates }, { data: rawVotes }] = await Promise.all([
    supabase.from(TABLES.candidates).select("*").order("created_at", { ascending: false }),
    supabase.from(TABLES.votes).select("*"),
  ]);

  const candidateRows: CandidatesRow[] = rawCandidates ?? [];
  const voteRows: VotesRow[] = rawVotes ?? [];

  const scoreMap = new Map<string, { score: number; count: number }>();
  const userVoteMap: Record<string, number> = {};

  for (const v of voteRows) {
    const entry = scoreMap.get(v.candidate_id) ?? { score: 0, count: 0 };
    entry.score += v.value;
    entry.count += 1;
    scoreMap.set(v.candidate_id, entry);

    if (v.user_id === user.id) {
      userVoteMap[v.candidate_id] = v.value;
    }
  }

  const candidatesWithScores: CandidateWithScore[] = candidateRows.map(
    (c: CandidatesRow) => ({
      ...c,
      score: scoreMap.get(c.id)?.score ?? 0,
      voteCount: scoreMap.get(c.id)?.count ?? 0,
    })
  );

  candidatesWithScores.sort(
    (a: CandidateWithScore, b: CandidateWithScore) => b.score - a.score
  );

  return (
    <main className="min-h-screen grain">
      <section className="py-[var(--space-section)]">
        <div className="container-edge">
          <div className="max-w-2xl">
            <span
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: "var(--color-coral)" }}
            >
              Recrutement
            </span>
            <h1
              className="mt-4 font-display text-balance text-[clamp(2rem,4.5vw,3.2rem)] font-bold leading-[1.02] tracking-tight"
              style={{ color: "var(--color-ink)" }}
            >
              Vos candidats, classés par score.
            </h1>
            <p
              className="mt-5 text-lg leading-relaxed"
              style={{ color: "var(--color-ink-soft)" }}
            >
              Votez pour chaque profil, suivez le classement en temps réel, et
              décidez ensemble.
            </p>
          </div>

          <div className="mt-14">
            <CandidatesList
              candidates={candidatesWithScores}
              userVotes={userVoteMap}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
