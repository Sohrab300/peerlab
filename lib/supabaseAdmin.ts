import { createClient } from "@supabase/supabase-js";

// Use only on server — ensure NODE bundler tree-shakes or that code never runs client-side.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

export const supabaseAdmin = createClient(url, serviceKey, {
  auth: { persistSession: false },
});
