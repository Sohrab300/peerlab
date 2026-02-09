import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  reservation_id: z.string().uuid(),
  actor_user_id: z.string().uuid(),
  qty_returned: z.number().int().positive().optional(),
  notes: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const parsed = schema.parse(payload);

    const { data, error } = await supabaseAdmin.rpc("checkin_reservation", {
      p_reservation_id: parsed.reservation_id,
      p_actor_user_id: parsed.actor_user_id,
      p_qty_returned: parsed.qty_returned ?? null,
      p_notes: parsed.notes ?? null,
    });

    if (error)
      return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ data }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
