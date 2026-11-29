import Link from "next/link";
import { LockKeyhole } from "lucide-react";

/**
 * Shown instead of the application form to visitors who aren't signed in.
 * `next` is where they come back to afterwards (the form they were trying to open).
 */
export default function SignInRequired({ next }: { next: string }) {
  const query = `next=${encodeURIComponent(next)}`;

  return (
    <main className="min-h-screen bg-[#F8FAFD] pb-16 text-[#102F59]">
      <section className="bg-[#102F59] px-5 py-10 text-white sm:py-12">
        <div className="mx-auto max-w-[1050px]">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue-200">1M Scholars</span>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Application Assistance</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">Tell us about yourself and we can help you understand the application process for your selected opportunity.</p>
        </div>
      </section>

      <div className="mx-auto max-w-xl px-5 pt-10 sm:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EEF5FF] text-[#2166E8]">
            <LockKeyhole size={26} aria-hidden="true" />
          </div>
          <h2 className="mt-5 text-2xl font-bold text-[#12396B]">Sign in to continue</h2>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Create a free account or sign in to send your application. It only takes a minute, and you can follow its progress under &ldquo;My Applications&rdquo; afterwards.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href={`/login?mode=signup&${query}`} className="inline-flex h-12 items-center justify-center rounded-xl bg-[#2166E8] px-7 text-sm font-bold text-white shadow-sm transition hover:bg-[#1554C7]">
              Create Account
            </Link>
            <Link href={`/login?mode=login&${query}`} className="inline-flex h-12 items-center justify-center rounded-xl border border-[#BFD4F7] bg-white px-7 text-sm font-bold text-[#2166E8] transition hover:bg-[#F3F7FF]">
              Sign In
            </Link>
          </div>
          <p className="mt-6 text-xs text-slate-400">Your answers are only used to help with this application.</p>
        </div>
      </div>
    </main>
  );
}
