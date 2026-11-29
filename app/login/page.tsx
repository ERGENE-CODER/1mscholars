import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { OPPORTUNITIES_PATH } from "@/lib/routes";
import { safeNext } from "@/lib/safe-next";
import AuthForm from "./auth-form";

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  // Already signed in: go where they were heading (e.g. back to the application form).
  if (data?.claims) {
    const { next } = await searchParams;
    redirect(safeNext(next) ?? OPPORTUNITIES_PATH);
  }

  return (
    <main className="flex min-h-[calc(100vh-94px)] w-full items-center justify-center bg-[#EEF5FF] px-4 py-12 sm:px-6">
      {/* AuthForm reads ?mode= and ?next= from the URL itself (see auth-form.tsx). */}
      <Suspense fallback={null}>
        <AuthForm />
      </Suspense>
    </main>
  );
}
