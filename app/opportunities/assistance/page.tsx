import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { PageSkeleton } from "../../component/StateViews";
import AssistanceForm from "./AssistanceForm";
import SignInRequired from "./SignInRequired";

/** The form lives at /opportunities/assistance?opportunity=<id>; only a plain id or "<id>-<slug>" is passed on. */
function formPath(opportunity: string | undefined) {
  return opportunity && /^\d+(-[\w-]*)?$/.test(opportunity)
    ? `/opportunities/assistance?opportunity=${opportunity}`
    : "/opportunities/assistance";
}

export default async function AssistancePage({
  searchParams,
}: {
  searchParams: Promise<{ opportunity?: string }>;
}) {
  const { opportunity } = await searchParams;

  // Only signed-in users can send an application: everyone else registers / signs in first,
  // then comes straight back here.
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) return <SignInRequired next={formPath(opportunity)} />;

  // useSearchParams() (inside the form) needs a Suspense boundary so the page can be prerendered.
  return (
    <Suspense fallback={<PageSkeleton label="Loading application form" />}>
      <AssistanceForm />
    </Suspense>
  );
}
