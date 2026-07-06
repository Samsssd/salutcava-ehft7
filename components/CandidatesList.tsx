"use client";

import { useMemo, useRef, useState, useTransition, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ThumbsUp,
  ThumbsDown,
  Trash2,
  ExternalLink,
  Plus,
  UserRound,
  Users,
  TrendingUp,
} from "lucide-react";
import { upsertVote } from "@/app/actions/votes";
import { createCandidate, deleteCandidate } from "@/app/actions/candidates";
import type { CandidatesRow } from "@/lib/supabase/tables";

export type CandidateWithScore = CandidatesRow & {
  score: number;
  voteCount: number;
};

function scoreBg(score: number): string {
  if (score > 0)
    return "color-mix(in srgb, var(--color-sage) 12%, var(--color-paper))";
  if (score < 0)
    return "color-mix(in srgb, var(--color-coral) 12%, var(--color-paper))";
  return "var(--color-paper)";
}

function scoreColor(score: number): string {
  if (score > 0) return "var(--color-sage)";
  if (score < 0) return "var(--color-coral)";
  return "var(--color-muted)";
}

function rankColor(index: number): string {
  if (index === 0) return "var(--color-coral)";
  if (index === 1) return "var(--color-sage)";
  return "var(--color-muted)";
}

export function CandidatesList({
  candidates: initialCandidates,
  userVotes: initialUserVotes,
}: {
  candidates: CandidateWithScore[];
  userVotes: Record<string, number>;
}) {
  const [candidates, setCandidates] =
    useState<CandidateWithScore[]>(initialCandidates);
  const [userVotes, setUserVotes] =
    useState<Record<string, number>>(initialUserVotes);
  const [votePendingId, setVotePendingId] = useState<string | null>(null);
  const [deletePendingId, setDeletePendingId] = useState<string | null>(null);
  const [addError, setAddError] = useState<string | null>(null);
  const [isAdding, startAddTransition] = useTransition();
  const [, startVoteTransition] = useTransition();
  const [, startDeleteTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  const sortedCandidates = useMemo(
    () =>
      [...candidates].sort(
        (a: CandidateWithScore, b: CandidateWithScore) => b.score - a.score
      ),
    [candidates]
  );

  const totalVotes = useMemo(
    () =>
      candidates.reduce(
        (sum: number, c: CandidateWithScore) => sum + c.voteCount,
        0
      ),
    [candidates]
  );

  const handleAdd = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setAddError(null);
    startAddTransition(async () => {
      const result = await createCandidate(formData);
      if (result.data) {
        const newCandidate: CandidateWithScore = {
          ...result.data,
          score: 0,
          voteCount: 0,
        };
        setCandidates((prev) => [...prev, newCandidate]);
        form.reset();
      } else {
        setAddError(result.error ?? "Une erreur est survenue.");
      }
    });
  };

  const handleVote = (candidateId: string, value: number) => {
    const currentVote = userVotes[candidateId] ?? 0;
    const newVote = currentVote === value ? 0 : value;
    const delta = newVote - currentVote;
    const voteCountDelta =
      currentVote === 0 && newVote !== 0
        ? 1
        : currentVote !== 0 && newVote === 0
        ? -1
        : 0;

    setUserVotes((prev) => ({ ...prev, [candidateId]: newVote }));
    setCandidates((prev) =>
      prev.map((c: CandidateWithScore) =>
        c.id === candidateId
          ? {
              ...c,
              score: c.score + delta,
              voteCount: c.voteCount + voteCountDelta,
            }
          : c
      )
    );

    setVotePendingId(candidateId);
    startVoteTransition(async () => {
      const result = await upsertVote(candidateId, newVote);
      if (result.error) {
        setUserVotes((prev) => ({ ...prev, [candidateId]: currentVote }));
        setCandidates((prev) =>
          prev.map((c: CandidateWithScore) =>
            c.id === candidateId
              ? {
                  ...c,
                  score: c.score - delta,
                  voteCount: c.voteCount - voteCountDelta,
                }
              : c
          )
        );
      }
      setVotePendingId((prev) => (prev === candidateId ? null : prev));
    });
  };

  const handleDelete = (id: string) => {
    setCandidates((prev) => prev.filter((c: CandidateWithScore) => c.id !== id));
    setDeletePendingId(id);
    startDeleteTransition(async () => {
      await deleteCandidate(id);
      setDeletePendingId((prev) => (prev === id ? null : prev));
    });
  };

  return (
    <div>
      {/* Stats bar */}
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2">
          <Users size={16} style={{ color: "var(--color-muted)" }} />
          <span
            className="font-mono text-sm"
            style={{ color: "var(--color-muted)" }}
          >
            {candidates.length}{" "}
            {candidates.length <= 1 ? "candidat" : "candidats"}
          </span>
        </div>
        <div
          className="h-4 w-px"
          style={{ backgroundColor: "var(--color-border)" }}
        />
        <div className="flex items-center gap-2">
          <TrendingUp size={16} style={{ color: "var(--color-muted)" }} />
          <span
            className="font-mono text-sm"
            style={{ color: "var(--color-muted)" }}
          >
            {totalVotes} {totalVotes <= 1 ? "vote" : "votes"}
          </span>
        </div>
      </div>

      {/* Add form */}
      <div
        className="mt-8 rounded-[var(--radius-lg)] border p-6 sm:p-8"
        style={{
          backgroundColor: "var(--color-paper-raised)",
          borderColor: "var(--color-border)",
        }}
      >
        <h2
          className="font-display text-lg font-bold"
          style={{ color: "var(--color-ink)" }}
        >
          Ajouter un candidat
        </h2>
        <form
          ref={formRef}
          onSubmit={handleAdd}
          className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end"
        >
          <div className="flex-1">
            <label
              htmlFor="candidate-name"
              className="mb-1.5 block font-mono text-xs uppercase tracking-wider"
              style={{ color: "var(--color-muted)" }}
            >
              Nom
            </label>
            <input
              id="candidate-name"
              name="name"
              type="text"
              required
              placeholder="Marie Dupont"
              className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-paper)] px-4 py-3 text-sm text-[var(--color-ink)] transition-colors placeholder:text-[var(--color-muted)] focus:border-[var(--color-coral)] focus:outline-none"
            />
          </div>
          <div className="flex-1">
            <label
              htmlFor="candidate-position"
              className="mb-1.5 block font-mono text-xs uppercase tracking-wider"
              style={{ color: "var(--color-muted)" }}
            >
              Poste
            </label>
            <input
              id="candidate-position"
              name="position"
              type="text"
              placeholder="Développeuse Senior"
              className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-paper)] px-4 py-3 text-sm text-[var(--color-ink)] transition-colors placeholder:text-[var(--color-muted)] focus:border-[var(--color-coral)] focus:outline-none"
            />
          </div>
          <div className="flex-1">
            <label
              htmlFor="candidate-cv"
              className="mb-1.5 block font-mono text-xs uppercase tracking-wider"
              style={{ color: "var(--color-muted)" }}
            >
              Lien CV
            </label>
            <input
              id="candidate-cv"
              name="cv_url"
              type="url"
              placeholder="https://..."
              className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-paper)] px-4 py-3 text-sm text-[var(--color-ink)] transition-colors placeholder:text-[var(--color-muted)] focus:border-[var(--color-coral)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={isAdding}
            className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] px-5 py-3 text-sm font-medium transition-colors disabled:opacity-50"
            style={{
              backgroundColor: "var(--color-coral)",
              color: "var(--color-paper)",
            }}
          >
            <Plus size={16} />
            <span>Ajouter</span>
          </button>
        </form>
        {addError && (
          <p
            className="mt-3 text-sm"
            style={{ color: "var(--color-coral)" }}
          >
            {addError}
          </p>
        )}
      </div>

      {/* Section divider */}
      <div className="mt-10 mb-5 flex items-center gap-3">
        <span
          className="font-mono text-xs uppercase tracking-widest"
          style={{ color: "var(--color-muted)" }}
        >
          Classement
        </span>
        <div
          className="h-px flex-1"
          style={{ backgroundColor: "var(--color-border)" }}
        />
      </div>

      {/* Candidate list / empty state */}
      {sortedCandidates.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed py-20 text-center"
          style={{ borderColor: "var(--color-border-strong)" }}
        >
          <div
            className="inline-flex h-14 w-14 items-center justify-center rounded-[var(--radius-full)]"
            style={{ backgroundColor: "var(--color-paper-raised)" }}
          >
            <UserRound size={24} style={{ color: "var(--color-muted)" }} />
          </div>
          <h3
            className="mt-5 font-display text-xl font-bold"
            style={{ color: "var(--color-ink)" }}
          >
            Aucun candidat pour l&apos;instant
          </h3>
          <p
            className="mt-2 max-w-xs text-sm"
            style={{ color: "var(--color-muted)" }}
          >
            Ajoutez votre premier candidat ci-dessus pour démarrer le vote.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <AnimatePresence mode="popLayout">
            {sortedCandidates.map((c: CandidateWithScore, i: number) => {
              const userVote = userVotes[c.id] ?? 0;
              const isActiveUp = userVote === 1;
              const isActiveDown = userVote === -1;
              const isVotePending = votePendingId === c.id;
              const isDeletePending = deletePendingId === c.id;
              const hasPosition =
                c.position != null && c.position !== "";
              const hasCv = c.cv_url != null && c.cv_url !== "";

              return (
                <motion.div
                  key={c.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    layout: { type: "spring", stiffness: 350, damping: 30 },
                    default: { duration: 0.3, ease: "easeOut" },
                  }}
                  className="group flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-paper-raised)] p-4 transition-shadow hover:shadow-[var(--shadow-soft)] sm:gap-4 sm:p-5"
                >
                  {/* Rank */}
                  <div className="w-7 flex-shrink-0 text-center sm:w-10">
                    <span
                      className="font-mono text-lg font-bold sm:text-2xl"
                      style={{ color: rankColor(i) }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="min-w-0 flex-1">
                    <h3
                      className="truncate font-display text-base font-bold sm:text-xl"
                      style={{ color: "var(--color-ink)" }}
                    >
                      {c.name}
                    </h3>
                    <div
                      className="mt-1 flex flex-wrap items-center gap-2 text-xs sm:text-sm"
                      style={{ color: "var(--color-muted)" }}
                    >
                      {hasPosition && <span>{c.position}</span>}
                      {hasPosition && hasCv && (
                        <span>·</span>
                      )}
                      {hasCv && (
                        <a
                          href={c.cv_url ?? undefined}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 transition-colors hover:text-[var(--color-coral)]"
                        >
                          Voir le CV
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Score badge */}
                  <div className="flex-shrink-0">
                    <div
                      className="inline-flex flex-col items-center rounded-[var(--radius-full)] border border-[var(--color-border)] px-3 py-1 sm:px-4 sm:py-1.5"
                      style={{ backgroundColor: scoreBg(c.score) }}
                    >
                      <motion.span
                        key={c.score}
                        initial={{ scale: 1.4, opacity: 0.5 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="font-mono text-sm font-bold leading-tight sm:text-base"
                        style={{ color: scoreColor(c.score) }}
                      >
                        {c.score > 0 ? `+${c.score}` : c.score}
                      </motion.span>
                      <span
                        className="hidden text-[10px] font-mono uppercase tracking-wider sm:block"
                        style={{ color: "var(--color-muted)" }}
                      >
                        {c.voteCount}{" "}
                        {c.voteCount <= 1 ? "vote" : "votes"}
                      </span>
                    </div>
                  </div>

                  {/* Vote buttons */}
                  <div className="flex flex-shrink-0 items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => handleVote(c.id, 1)}
                      disabled={isVotePending}
                      aria-label="Voter pour ce candidat"
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-full)] border transition-all disabled:opacity-50 sm:h-10 sm:w-10 ${
                        isActiveUp
                          ? "border-[var(--color-sage)] bg-[var(--color-sage)] text-[var(--color-paper)]"
                          : "border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-sage)] hover:text-[var(--color-sage)]"
                      }`}
                    >
                      <ThumbsUp size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleVote(c.id, -1)}
                      disabled={isVotePending}
                      aria-label="Voter contre ce candidat"
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-full)] border transition-all disabled:opacity-50 sm:h-10 sm:w-10 ${
                        isActiveDown
                          ? "border-[var(--color-coral)] bg-[var(--color-coral)] text-[var(--color-paper)]"
                          : "border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-coral)] hover:text-[var(--color-coral)]"
                      }`}
                    >
                      <ThumbsDown size={15} />
                    </button>
                  </div>

                  {/* Delete */}
                  <button
                    type="button"
                    onClick={() => handleDelete(c.id)}
                    disabled={isDeletePending}
                    aria-label="Supprimer le candidat"
                    className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-muted)] transition-all hover:bg-[var(--color-coral)] hover:text-[var(--color-paper)] disabled:opacity-50 sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <Trash2 size={16} />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
