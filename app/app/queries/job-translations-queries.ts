import type { Database } from "@/utils/supabase/database.types";
import type { SupabaseClient } from "@supabase/supabase-js";

export function fetchJobTranslationsByLocale(
  client: SupabaseClient<Database>,
  locale: string,
) {
  return client
    .from("job_translations")
    .select("*, jobs()")
    .order("jobs(display_order)", { ascending: true })
    .order("job_id", { ascending: true })
    .eq("locale", locale);
}
