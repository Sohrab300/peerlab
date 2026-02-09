import { NextResponse } from "next/server";
import { createReservationSchema } from "@/lib/schemas";
import { supabaseAdmin } from "@/lib/supabaseAdmin"; // RPC uses admin key

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const parsed = createReservationSchema.parse(payload);

    const start = new Date(parsed.start).toISOString();
    const end = new Date(parsed.end).toISOString();

    // call RPC which does locking & validation
    const { data, error } = await supabaseAdmin.rpc("create_reservation", {
      p_equipment_id: parsed.equipment_id,
      p_user_id: parsed.user_id,
      p_start: start,
      p_end: end,
      p_qty: parsed.qty,
      p_notes: parsed.notes ?? null,
    });

    if (error) {
      // map DB error messages to friendly client messages
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ data }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

// GET

import { supabase } from "@/lib/supabaseClient";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const mine = url.searchParams.get("mine") === "true";
    const limit = Number(url.searchParams.get("limit") ?? 50);

    if (mine) {
      // Expect Authorization: Bearer <access_token>
      const authHeader = req.headers.get("authorization") ?? "";
      const token = authHeader.replace(/^Bearer\s+/i, "").trim();
      if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }

      // set token on client for this request (ensure compatibility with your supabase client version)
      // @ts-ignore
      supabase.auth.setAuth?.(token);

      // the anon client will now perform queries as the user and RLS will apply
      const { data, error } = await supabase
        .from("reservations")
        .select("*")
        .limit(limit)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return NextResponse.json({ data });
    } else {
      // admin-style fetch (use admin client in your real admin endpoint)
      return NextResponse.json({ error: "Not implemented" }, { status: 400 });
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  } finally {
    // clear auth for safety if using global client with setAuth
    // @ts-ignore
    supabase.auth.setAuth?.(null);
  }
}
