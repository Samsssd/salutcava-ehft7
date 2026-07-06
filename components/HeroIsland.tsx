"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ThumbsUp, Users, Star } from "lucide-react";

export function HeroIsland() {
  return (
    <section className="relative overflow-hidden grain" style={{ backgroundColor: "var(--color-paper)" }}>
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full opacity-[0.07] blur-3xl"
        style={{ backgroundColor: "var(--color-coral)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 -left-40 h-[30rem] w-[30rem] rounded-full opacity-[0.06] blur-3xl"
        style={{ backgroundColor: "var(--color-sage)" }}
      />

      <div className="container-edge relative py-[var(--space-section)]">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-[var(--radius-full)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest"
              style={{
                backgroundColor: "color-mix(in srgb, var(--color-coral) 12%, transparent)",
                color: "var(--color-coral-deep)",
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--color-coral)" }} />
              Recrutement collaboratif
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-balance text-[clamp(2.6rem,6vw,4.4rem)] font-bold leading-[0.98] tracking-tight"
              style={{ color: "var(--color-ink)" }}
            >
              Recrutez ensemble.
              <br />
              <span style={{ color: "var(--color-coral)" }}>Votez</span> en équipe.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-balance text-lg leading-relaxed"
              style={{ color: "var(--color-slate)" }}
            >
              SalutCaVa? centralise vos candidats et laisse chaque membre de l&apos;équipe exprimer son vote.
              Un score transparent, une décision partagée, zéro mail perdu.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/auth"
                className="group inline-flex items-center gap-2 rounded-[var(--radius-full)] px-6 py-3.5 text-base font-semibold transition-transform hover:scale-[1.03]"
                style={{ backgroundColor: "var(--color-coral)", color: "var(--color-paper)" }}
              >
                Démarrer le vote
                <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/candidates"
                className="inline-flex items-center gap-2 rounded-[var(--radius-full)] px-6 py-3.5 text-base font-semibold transition-colors"
                style={{
                  border: "1px solid var(--color-border-strong)",
                  color: "var(--color-ink)",
                  backgroundColor: "transparent",
                }}
              >
                Voir les candidats
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-10 flex items-center gap-6 text-sm"
              style={{ color: "var(--color-muted)" }}
            >
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" style={{ color: "var(--color-coral)" }} />
                <span>Pour toute l&apos;équipe</span>
              </div>
              <div className="flex items-center gap-2">
                <ThumbsUp className="h-4 w-4" style={{ color: "var(--color-coral)" }} />
                <span>Vote par membre</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div
              className="rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-lift)]"
              style={{ backgroundColor: "var(--color-paper-raised)", border: "1px solid var(--color-border)" }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--color-muted)" }}>
                  Classement · score total
                </span>
                <span
                  className="rounded-[var(--radius-full)] px-2.5 py-1 text-xs font-semibold"
                  style={{ backgroundColor: "var(--color-ink)", color: "var(--color-paper)" }}
                >
                  Live
                </span>
              </div>

              <ul className="mt-5 space-y-3">
                {[
                  { name: "Camille Roux", pos: "Product Designer", score: 14, you: 2 },
                  { name: "Idris Benali", pos: "Lead Frontend", score: 11, you: 1 },
                  { name: "Sara Lemaire", pos: "Backend Engineer", score: 7, you: 0 },
                ].map((c, i: number) => (
                  <li
                    key={c.name}
                    className="flex items-center gap-4 rounded-[var(--radius-md)] p-3.5"
                    style={{ backgroundColor: "var(--color-paper)", border: "1px solid var(--color-border)" }}
                  >
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-[var(--radius-sm)] font-display text-base font-bold"
                      style={{ backgroundColor: "var(--color-ink)", color: "var(--color-paper)" }}
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold" style={{ color: "var(--color-ink)" }}>
                        {c.name}
                      </p>
                      <p className="truncate text-xs" style={{ color: "var(--color-muted)" }}>
                        {c.pos}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Star className="h-4 w-4" style={{ color: "var(--color-coral)" }} />
                      <span className="font-mono text-sm font-semibold" style={{ color: "var(--color-ink)" }}>
                        {c.score}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div
                className="mt-5 flex items-center justify-between rounded-[var(--radius-md)] px-4 py-3"
                style={{ backgroundColor: "color-mix(in srgb, var(--color-coral) 10%, transparent)" }}
              >
                <span className="text-sm font-medium" style={{ color: "var(--color-coral-deep)" }}>
                  Votre vote est enregistré
                </span>
                <ThumbsUp className="h-4 w-4" style={{ color: "var(--color-coral)" }} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
