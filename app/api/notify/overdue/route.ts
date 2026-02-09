import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    // Call DB helper to get overdue reservations
    const { data, error } = await supabaseAdmin.rpc(
      "notify_overdue_reservations",
    );

    if (error) throw error;

    // Example: iterate and trigger external notifications (email/SMS) or insert into notifications table
    // Keep the actual send outside the DB transaction; perform best-effort and log failures.
    for (const r of data ?? []) {
      // Example: call your notification system (SendGrid, etc.)
      // await fetch(process.env.NOTIFICATION_ENDPOINT!, { method: 'POST', body: JSON.stringify({...}) });
    }

    return NextResponse.json({ ok: true, count: (data ?? []).length });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
