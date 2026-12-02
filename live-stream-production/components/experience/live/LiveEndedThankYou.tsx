import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function LiveEndedThankYou() {
  return (
    <main className="grid min-h-dvh place-items-center bg-zinc-950 px-5 py-10 text-white">
      <section className="w-full max-w-xl rounded-2xl border border-white/12 bg-zinc-900 p-8 text-center shadow-2xl sm:p-10">
        <CheckCircle2 className="mx-auto size-9 text-zinc-300" aria-hidden="true" />
        <p className="mt-5 font-ui text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
          Live experience complete
        </p>
        <h1 className="mt-3 font-headline text-5xl uppercase tracking-[0.08em]">Thank You</h1>
        <p className="mx-auto mt-4 max-w-md font-body text-base leading-7 text-zinc-400">
          Thank you for watching and supporting the event.
        </p>
        <Link
          href="/watch"
          className="mt-7 inline-flex min-h-12 items-center justify-center rounded-lg border border-white/20 px-6 font-ui text-xs font-semibold uppercase tracking-[0.12em] transition hover:bg-white/10"
        >
          Explore Watch
        </Link>
      </section>
    </main>
  );
}
