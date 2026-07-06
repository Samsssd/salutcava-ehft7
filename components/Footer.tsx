import Link from "next/link";

const LINKS: { href: string; label: string }[] = [
  { href: "/", label: "Accueil" },
  { href: "/candidates", label: "Candidats" },
  { href: "/auth", label: "Connexion" },
];

export function Footer() {
  return (
    <footer
      className="mt-auto border-t"
      style={{
        backgroundColor: "var(--color-ink)",
        color: "var(--color-paper)",
        borderColor: "var(--color-ink)",
      }}
    >
      <div className="container-edge py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span
                className="grid h-8 w-8 place-items-center rounded-[var(--radius-sm)] font-display text-lg font-bold leading-none"
                style={{ backgroundColor: "var(--color-coral)", color: "var(--color-paper)" }}
              >
                S
              </span>
              <span className="font-display text-xl font-bold tracking-tight">SalutCaVa?</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "color-mix(in srgb, var(--color-paper) 65%, transparent)" }}>
              L&apos;outil de recrutement collaboratif pour suivre vos candidats et trancher ensemble, au rythme de l&apos;équipe.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {LINKS.map((item: { href: string; label: string }) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-[var(--color-coral)]"
                style={{ color: "color-mix(in srgb, var(--color-paper) 78%, transparent)" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div
          className="mt-10 flex flex-col gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "color-mix(in srgb, var(--color-paper) 14%, transparent)", color: "color-mix(in srgb, var(--color-paper) 50%, transparent)" }}
        >
          <span>© {new Date().getFullYear()} SalutCaVa? — Recrutement d&apos;équipe.</span>
          <span className="font-mono uppercase tracking-widest">app_1c3749</span>
        </div>
      </div>
    </footer>
  );
}
