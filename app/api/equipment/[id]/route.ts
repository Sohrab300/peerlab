import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function GET(
  req: Request,
  { params }: { params: { id: string } },
) {
  try {
    const id = params.id;
    const { data, error } = await supabase
      .from("equipment")
      .select("*")
      .eq("id", id)
      .single();
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    return NextResponse.json({ data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// PATCH

import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { z } from "zod";

const updateEquipmentSchema = z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
  total_quantity: z.number().int().positive().optional(),
  photo_path: z.string().optional(),
});

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } },
) {
  try {
    const parsedBody = updateEquipmentSchema.parse(await req.json());
    const id = params.id;

    // If updating total_quantity, you may want to adjust available_quantity accordingly (app logic)
    const updates: any = {
      ...parsedBody,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabaseAdmin
      .from("equipment")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
