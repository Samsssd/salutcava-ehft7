import Link from "next/link";
import { HeroIsland } from "@/components/HeroIsland";
import { FeatureReveal } from "@/components/FeatureReveal";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const FEATURES: { iconName: string; title: string; body: string }[] = [
  {
    iconName: "Users",
    title: "Centralisez vos candidats",
    body:
      "Ajoutez chaque candidat avec son poste et un lien vers son CV. Plus besoin de fouiller dans une boîte mail partagée.",
  },
  {
    iconName: "ThumbsUp",
    title: "Votez, chacun son tour",
    body:
      "Chaque membre de l'équipe exprime son vote. Les contributions sont rattachées à votre session, sans ambiguïté.",
  },
  {
    iconName: "TrendingUp",
    title: "Un score total, clair",
    body:
      "La somme des votes produit un classement lisible d'un coup d'œil. Le meilleur candidat remonte naturellement.",
  },
  {
    iconName: "Eye",
    title: "Transparence totale",
    body:
      "Tout l'historique reste visible pour l'équipe. Fini les décisions opaques prises dans un coin de Slack.",
  },
];

const STEPS: { n: string; title: string; body: string }[] = [
  {
    n: "01",
    title: "Créez un compte",
    body: "Une adresse e-mail suffit. Votre profil d'équipe est prêt en quelques secondes.",
  },
  {
    n: "02",
    title: "Ajoutez vos candidats",
    body: "Renseignez le nom, le poste visé et un lien de CV pour chaque profil évalué.",
  },
  {
    n: "03",
    title: "L'équipe vote",
    body: "Chacun donne son avis. Les scores s'additionnent en temps réel sur le classement.",
  },
  {
    n: "04",
    title: "Tranchez ensemble",
    body: "Le classement par score total guide la décision finale, sans débats interminables.",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroIsland />

      {/* Features */}
      <section className="py-[var(--space-section)]">
        <div className="container-edge">
          <div className="max-w-2xl">
            <span
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: "var(--color-coral)" }}
            >
              Pourquoi SalutCaVa?
            </span>
            <h2
              className="mt-4 font-display text-balance text-[clamp(2rem,4.5vw,3.2rem)] font-bold leading-[1.02] tracking-tight"
              style={{ color: "var(--color-ink)" }}
            >
              Le recrutement devient une conversation, pas un channel oublié.
            </h2>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {FEATURES.map(
              (f: { iconName: string; title: string; body: string }, i: number) => (
                <FeatureReveal
                  key={f.title}
                  iconName={f.iconName}
                  title={f.title}
                  body={f.body}
                  index={i}
                />
              )
            )}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section
        className="py-[var(--space-section)]"
        style={{ backgroundColor: "var(--color-paper-raised)" }}
      >
        <div className="container-edge">
          <div className="max-w-2xl">
            <span
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: "var(--color-coral)" }}
            >
              Comment ça marche
            </span>
            <h2
              className="mt-4 font-display text-balance text-[clamp(2rem,4.5vw,3.2rem)] font-bold leading-[1.02] tracking-tight"
              style={{ color: "var(--color-ink)" }}
            >
              Quatre étapes, de l&apos;inscription à la décision.
            </h2>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s: { n: string; title: string; body: string }) => (
              <div
                key={s.n}
                className="hairline rounded-[var(--radius-lg)] p-6"
                style={{ backgroundColor: "var(--color-paper)" }}
              >
                <span
                  className="font-mono text-sm font-semibold"
                  style={{ color: "var(--color-coral)" }}
                >
                  {s.n}
                </span>
                <h3
                  className="mt-3 font-display text-lg font-bold leading-snug"
                  style={{ color: "var(--color-ink)" }}
                >
                  {s.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: "var(--color-muted)" }}
                >
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-[var(--space-section)]">
        <div className="container-edge">
          <div
            className="hairline grain rounded-[var(--radius-xl)] px-8 py-14 text-center sm:px-16"
            style={{ backgroundColor: "var(--color-paper-raised)" }}
          >
            <h2
              className="mx-auto max-w-2xl font-display text-balance text-[clamp(2rem,4.5vw,3.2rem)] font-bold leading-[1.02] tracking-tight"
              style={{ color: "var(--color-ink)" }}
            >
              Prêts à trancher ensemble?
            </h2>
            <p
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed"
              style={{ color: "var(--color-muted)" }}
            >
              Créez un compte en quelques secondes et centralisez vos candidats. L&apos;équipe vote, le classement tranche.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/auth"
                className="inline-flex items-center gap-2 rounded-[var(--radius-full)] px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.02]"
                style={{
                  backgroundColor: "var(--color-coral)",
                  color: "var(--color-paper)",
                }}
              >
                Commencer maintenant
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/candidates"
                className="inline-flex items-center gap-2 rounded-[var(--radius-full)] px-6 py-3 text-sm font-semibold transition-colors"
                style={{
                  backgroundColor: "transparent",
                  color: "var(--color-ink)",
                  border: "1px solid var(--color-border-strong)",
                }}
              >
                <CheckCircle2 className="h-4 w-4" />
                Voir les candidats
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
