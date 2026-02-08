import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!url || !serviceRoleKey) {
  throw new Error("Missing Supabase admin env variables. Check .env.local");
}

export const supabaseAdmin = createClient(url, serviceRoleKey, {
  // Using a server client: don't expose this to the browser.
});
