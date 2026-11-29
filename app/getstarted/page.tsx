import { redirect } from "next/navigation";
import { OPPORTUNITIES_PATH } from "@/lib/routes";

// The "get started" survey was removed. This keeps old links and emails working.
export default function GetStartedPage() {
  redirect(OPPORTUNITIES_PATH);
}
