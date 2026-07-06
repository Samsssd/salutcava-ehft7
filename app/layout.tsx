import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "SalutCaVa? — Recrutement d'équipe",
  description:
    "L'outil collaboratif pour suivre vos candidats et voter en équipe. Centralisez, votez, tranchez ensemble.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="fr">
      <body className="flex min-h-screen flex-col" style={{ backgroundColor: "var(--color-paper)" }}>
        <Header user={user ? { email: user.email ?? null } : null} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
