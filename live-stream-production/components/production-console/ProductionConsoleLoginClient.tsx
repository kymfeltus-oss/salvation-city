"use client";

import { useState } from "react";
import { Loader2, LockKeyhole, Radio } from "lucide-react";
import type { ProductionConsoleBranding } from "@/lib/production-console/branding";
import { PASSWORD_MIN_LENGTH } from "@/lib/auth/password-policy";

type ProductionConsoleLoginClientProps = {
  branding: ProductionConsoleBranding;
  nextPath: string;
  authError?: string | null;
};

export default function ProductionConsoleLoginClient({
  branding,
  nextPath,
  authError,
}: ProductionConsoleLoginClientProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(authError ?? null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || !password) return;

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/studio/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });
      const result = (await response.json()) as { success?: boolean; error?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.error ?? "Production access could not be verified.");
      }

      window.location.assign(nextPath);
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : "Production access could not be verified.",
      );
      setSubmitting(false);
    }
  };

  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden bg-[#020203] px-4 py-10 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at 25% 0%, ${branding.accentColor}55, transparent 34%), radial-gradient(circle at 78% 14%, ${branding.secondaryColor}44, transparent 32%)`,
        }}
      />

      <section className="relative z-10 w-full max-w-md rounded-2xl border border-white/12 bg-[#07090d]/95 p-6 shadow-2xl sm:p-8">
        <header className="text-center">
          {branding.logoUrl ? (
            // The URL is controlled by the white-label deployment.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={branding.logoUrl}
              alt={branding.brandName}
              className="mx-auto mb-5 max-h-24 max-w-[15rem] object-contain"
            />
          ) : (
            <div
              className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-2xl border bg-black/35 font-headline text-3xl"
              style={{ borderColor: `${branding.accentColor}88`, color: branding.accentColor }}
              aria-hidden="true"
            >
              {branding.brandMark}
            </div>
          )}
          <p
            className="font-ui text-[0.6rem] font-black uppercase tracking-[0.22em]"
            style={{ color: branding.accentColor }}
          >
            {branding.brandName}
          </p>
          <h1 className="mt-2 font-headline text-3xl uppercase tracking-[0.04em]">
            Production Access
          </h1>
          <p className="mx-auto mt-2 max-w-sm font-body text-sm leading-relaxed text-white/55">
            Sign in with an authorized production-team account.
          </p>
        </header>

        <form className="mt-7 space-y-4" onSubmit={(event) => void handleSubmit(event)}>
          <label className="block">
            <span className="mb-1.5 block font-ui text-[0.58rem] font-bold uppercase tracking-[0.12em] text-white/62">
              Production email
            </span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="producer@example.com"
              className="min-h-12 w-full rounded-lg border border-white/12 bg-black/35 px-4 font-body text-sm text-white outline-none transition placeholder:text-white/30 focus:border-white/35"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block font-ui text-[0.58rem] font-bold uppercase tracking-[0.12em] text-white/62">
              Password
            </span>
            <input
              type="password"
              required
              minLength={PASSWORD_MIN_LENGTH}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Production credentials"
              className="min-h-12 w-full rounded-lg border border-white/12 bg-black/35 px-4 font-body text-sm text-white outline-none transition placeholder:text-white/30 focus:border-white/35"
            />
          </label>

          <p className="font-body text-xs leading-relaxed text-white/42">
            Authorized production accounts require a password of at least {PASSWORD_MIN_LENGTH}{" "}
            characters.
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-4 font-ui text-xs font-black uppercase tracking-[0.12em] text-black transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
            style={{ backgroundColor: branding.accentColor }}
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Signing in
              </>
            ) : (
              <>
                <LockKeyhole className="h-4 w-4" aria-hidden="true" />
                Enter studio
              </>
            )}
          </button>
        </form>

        {error ? (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-red-400/35 bg-red-500/10 px-3 py-2 font-body text-sm text-red-100"
          >
            {error}
          </p>
        ) : null}

        <p className="mt-6 flex items-center justify-center gap-2 font-ui text-[0.52rem] font-bold uppercase tracking-[0.12em] text-white/35">
          <Radio className="h-3.5 w-3.5" aria-hidden="true" />
          Secure live operations
        </p>
      </section>
    </main>
  );
}
