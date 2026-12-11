/** @jest-environment node */

import { createClient } from "@supabase/supabase-js";
import { fetchJobTranslationsByLocale } from "./job-translations-queries";
import type { Database } from "@/utils/supabase/database.types";

it.each(["ja", "en"])(
  "requests the configured job display order for %s",
  async (locale) => {
    const fetchOptions = jest
      .fn<Promise<Response>, [RequestInfo | URL]>()
      .mockResolvedValue(Response.json([]));
    const client = createClient<Database>(
      "https://supabase.example.test",
      "test-key",
      { global: { fetch: fetchOptions }, auth: { persistSession: false } },
    );

    const { error } = await fetchJobTranslationsByLocale(client, locale);

    expect(error).toBeNull();
    expect(fetchOptions).toHaveBeenCalledTimes(1);
    const [[request]] = fetchOptions.mock.calls;
    const url = new URL(new Request(request).url);
    expect(url.pathname).toBe("/rest/v1/job_translations");
    expect(url.searchParams.get("locale")).toBe(`eq.${locale}`);
    expect(url.searchParams.get("order")).toBe(
      "jobs(display_order).asc,job_id.asc",
    );
    expect(url.searchParams.get("select")).toBe("*,jobs()");
  },
);
