import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Log in — Qwestai",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <main className="mx-auto flex max-w-sm flex-col px-5 py-24 sm:px-8">
      <h1 className="font-display text-3xl font-bold text-foreground">
        Log in to Qwestai
      </h1>
      <p className="mt-2 text-sm text-muted">
        Access your studio and saved videos.
      </p>
      <LoginForm next={next && next.startsWith("/") ? next : "/dashboard"} />
    </main>
  );
}
