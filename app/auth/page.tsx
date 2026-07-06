import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signIn, signUp } from "@/app/actions/auth";

export default async function AuthPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/");
  }

  return (
    <main
      className="grain min-h-[calc(100vh-200px)] py-[var(--space-section)]"
      style={{ backgroundColor: "var(--color-paper)" }}
    >
      <div className="container-edge">
        <div className="mx-auto max-w-xl text-center">
          <span
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: "var(--color-coral)" }}
          >
            Accès équipe
          </span>
          <h1
            className="mt-4 font-display text-balance text-[clamp(2rem,5vw,3.2rem)] font-bold leading-[1.02] tracking-tight"
            style={{ color: "var(--color-ink)" }}
          >
            Rejoignez le tableau de recrutement.
          </h1>
          <p
            className="mx-auto mt-5 max-w-md text-balance text-base leading-relaxed"
            style={{ color: "var(--color-muted)" }}
          >
            Connectez-vous pour suivre les candidats et voter. Pas encore de
            compte ? Créez-le en quelques secondes.
          </p>
        </div>

        <div className="mt-12">
          <div className="mx-auto grid max-w-md gap-6 sm:grid-cols-2">
            <form
              action={async (formData: FormData) => {
                await signIn(formData);
              }}
              className="space-y-4 rounded-[var(--radius-md)] p-6"
              style={{
                backgroundColor: "var(--color-paper-raised)",
                border: "1px solid var(--color-border)",
              }}
            >
              <h2
                className="font-display text-xl font-bold"
                style={{ color: "var(--color-ink)" }}
              >
                Se connecter
              </h2>
              <div>
                <label
                  htmlFor="signin-email"
                  className="block text-sm font-medium"
                  style={{ color: "var(--color-ink)" }}
                >
                  E-mail
                </label>
                <input
                  id="signin-email"
                  name="email"
                  type="email"
                  required
                  className="mt-1 w-full rounded-[var(--radius-sm)] px-3 py-2 outline-none"
                  style={{
                    backgroundColor: "var(--color-paper)",
                    border: "1px solid var(--color-border)",
                    color: "var(--color-ink)",
                  }}
                />
              </div>
              <div>
                <label
                  htmlFor="signin-password"
                  className="block text-sm font-medium"
                  style={{ color: "var(--color-ink)" }}
                >
                  Mot de passe
                </label>
                <input
                  id="signin-password"
                  name="password"
                  type="password"
                  required
                  className="mt-1 w-full rounded-[var(--radius-sm)] px-3 py-2 outline-none"
                  style={{
                    backgroundColor: "var(--color-paper)",
                    border: "1px solid var(--color-border)",
                    color: "var(--color-ink)",
                  }}
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-[var(--radius-sm)] px-4 py-2 font-medium"
                style={{
                  backgroundColor: "var(--color-coral)",
                  color: "var(--color-paper)",
                }}
              >
                Se connecter
              </button>
            </form>
            <form
              action={async (formData: FormData) => {
                await signUp(formData);
              }}
              className="space-y-4 rounded-[var(--radius-md)] p-6"
              style={{
                backgroundColor: "var(--color-paper-raised)",
                border: "1px solid var(--color-border)",
              }}
            >
              <h2
                className="font-display text-xl font-bold"
                style={{ color: "var(--color-ink)" }}
              >
                Créer un compte
              </h2>
              <div>
                <label
                  htmlFor="signup-name"
                  className="block text-sm font-medium"
                  style={{ color: "var(--color-ink)" }}
                >
                  Nom complet
                </label>
                <input
                  id="signup-name"
                  name="full_name"
                  type="text"
                  className="mt-1 w-full rounded-[var(--radius-sm)] px-3 py-2 outline-none"
                  style={{
                    backgroundColor: "var(--color-paper)",
                    border: "1px solid var(--color-border)",
                    color: "var(--color-ink)",
                  }}
                />
              </div>
              <div>
                <label
                  htmlFor="signup-email"
                  className="block text-sm font-medium"
                  style={{ color: "var(--color-ink)" }}
                >
                  E-mail
                </label>
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  required
                  className="mt-1 w-full rounded-[var(--radius-sm)] px-3 py-2 outline-none"
                  style={{
                    backgroundColor: "var(--color-paper)",
                    border: "1px solid var(--color-border)",
                    color: "var(--color-ink)",
                  }}
                />
              </div>
              <div>
                <label
                  htmlFor="signup-password"
                  className="block text-sm font-medium"
                  style={{ color: "var(--color-ink)" }}
                >
                  Mot de passe
                </label>
                <input
                  id="signup-password"
                  name="password"
                  type="password"
                  required
                  className="mt-1 w-full rounded-[var(--radius-sm)] px-3 py-2 outline-none"
                  style={{
                    backgroundColor: "var(--color-paper)",
                    border: "1px solid var(--color-border)",
                    color: "var(--color-ink)",
                  }}
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-[var(--radius-sm)] px-4 py-2 font-medium"
                style={{
                  backgroundColor: "var(--color-ink)",
                  color: "var(--color-paper)",
                }}
              >
                Créer un compte
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
