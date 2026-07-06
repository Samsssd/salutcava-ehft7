"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTransition } from "react";
import { signOut } from "@/app/actions/auth";
import { LogOut } from "lucide-react";

const NAV: { href: string; label: string }[] = [
  { href: "/", label: "Accueil" },
  { href: "/candidates", label: "Candidats" },
];

export function Header({ user }: { user: { email: string | null } | null }) {
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        backgroundColor: "color-mix(in srgb, var(--color-paper) 82%, transparent)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="container-edge flex h-16 items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <span
            className="grid h-8 w-8 place-items-center rounded-[var(--radius-sm)] font-display text-lg font-bold leading-none"
            style={{
              backgroundColor: "var(--color-ink)",
              color: "var(--color-paper)",
            }}
          >
            S
          </span>
          <span className="font-display text-xl font-bold tracking-tight" style={{ color: "var(--color-ink)" }}>
            SalutCaVa?
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item: { href: string; label: string }) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative rounded-[var(--radius-sm)] px-3.5 py-2 text-sm font-medium transition-colors"
                style={{
                  color: active ? "var(--color-ink)" : "var(--color-muted)",
                  backgroundColor: active ? "color-mix(in srgb, var(--color-coral) 12%, transparent)" : "transparent",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <span
                className="hidden text-sm sm:inline"
                style={{ color: "var(--color-muted)" }}
              >
                {user.email}
              </span>
              <form
                action={() => {
                  startTransition(async () => {
                    await signOut();
                  });
                }}
              >
                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex items-center gap-1.5 rounded-[var(--radius-full)] px-3.5 py-2 text-sm font-medium transition-all disabled:opacity-60"
                  style={{
                    backgroundColor: "var(--color-ink)",
                    color: "var(--color-paper)",
                  }}
                >
                  <LogOut className="h-3.5 w-3.5" />
                  {pending ? "…" : "Déconnexion"}
                </button>
              </form>
            </div>
          ) : (
            <Link
              href="/auth"
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-full)] px-4 py-2 text-sm font-semibold transition-transform hover:scale-[1.02]"
              style={{
                backgroundColor: "var(--color-coral)",
                color: "var(--color-paper)",
              }}
            >
              Connexion
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
