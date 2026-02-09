// GET
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const tag = url.searchParams.get("tag"); // single tag filter
    const available = url.searchParams.get("available"); // 'true' or 'false'
    const limit = Number(url.searchParams.get("limit") ?? 20);
    const after = url.searchParams.get("after"); // cursor: ISO timestamp or id

    // base query
    let qb = supabase.from("equipment").select("*");

    if (tag) {
      // require tag to be present in tags array
      qb = qb.contains("tags", [tag]);
    }

    if (available === "true") {
      qb = qb.gte("available_quantity", 1);
    } else if (available === "false") {
      qb = qb.eq("available_quantity", 0);
    }

    // Keyset-style pagination by created_at (cursor = created_at ISO)
    qb = qb.order("created_at", { ascending: false }).limit(limit);
    if (after) {
      // get rows before the given created_at (older than 'after')
      qb = qb.lt("created_at", after);
    }

    const { data, error } = await qb;
    if (error) throw error;
    return NextResponse.json({ data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

// POST

import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { z } from "zod";

const createEquipmentSchema = z.object({
  sku: z.string(),
  name: z.string().min(1),
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
  total_quantity: z.number().int().positive().default(1),
  photo_path: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const parsed = createEquipmentSchema.parse(payload);

    // TODO: verify actor is admin (your app auth); example assumes protected route
    const { data, error } = await supabaseAdmin
      .from("equipment")
      .insert({
        sku: parsed.sku,
        name: parsed.name,
        description: parsed.description ?? null,
        tags: parsed.tags ?? [],
        total_quantity: parsed.total_quantity,
        available_quantity: parsed.total_quantity,
        photo_path: parsed.photo_path ?? null,
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ data }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
