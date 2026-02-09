import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { NextResponse } from "next/server";
import { z } from "zod";

const bodySchema = z.object({
  status: z.enum([
    "pending",
    "approved",
    "rejected",
    "canceled",
    "checked_out",
    "returned",
  ]),
  admin_notes: z.string().optional(),
});

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } },
) {
  try {
    // TODO: ensure caller is admin/tech in your middleware
    const body = await req.json();
    const parsed = bodySchema.parse(body);
    const id = params.id;

    const { data, error } = await supabaseAdmin
      .from("reservations")
      .update({
        status: parsed.status,
        notes: parsed.admin_notes ?? null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
