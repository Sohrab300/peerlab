import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { z } from "zod";

const bodySchema = z.object({
  reservation_id: z.string().uuid(),
  approve: z.boolean(),
  admin_notes: z.string().optional(),
});

export async function POST(req: Request) {
  const json = await req.json();
  const parsed = bodySchema.parse(json);

  // Simple example: if approve, set status to 'approved', create transaction or adjust available_quantity
  const { data, error } = await supabaseAdmin
    .from("reservations")
    .update({
      status: parsed.approve ? "approved" : "rejected",
      updated_at: new Date().toISOString(),
      notes: parsed.admin_notes ?? null,
    })
    .eq("id", parsed.reservation_id)
    .select("*")
    .single();

  if (error)
    return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data }, { status: 200 });
}
