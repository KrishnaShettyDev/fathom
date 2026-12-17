import { redirect } from "next/navigation";
import { getSupabaseConfig } from "../../lib/supabase/config";

export const dynamic = "force-dynamic";

export default function SetupPage() {
  redirect(getSupabaseConfig() ? "/login" : "/");
}
