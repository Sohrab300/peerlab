import { NextResponse } from "next/server";
import { supabaseAdmin } from "../../../lib/supabaseAdmin";
import { z } from "zod";

export async function GET() {
  const { data, error } = await supabaseAdmin
    .from("equipment")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data || []);
}

const createSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  quantity: z.number().int().min(1).default(1),
  location: z.string().optional(),
  tags: z.array(z.string()).optional(),
  photo_path: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const token = req.headers.get("authorization")?.replace("Bearer ", "");
    const body = await req.json();
    const parsed = createSchema.parse(body);

    // Validate token and check user role
    if (!token)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { data: userData, error: userErr } =
      await supabaseAdmin.auth.getUser(token);
    if (userErr || !userData?.user)
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });

    const userId = userData.user.id;

    // Fetch profile to verify role
    const { data: profiles } = await supabaseAdmin
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .limit(1)
      .maybeSingle();

    const role = (profiles as any)?.role;
    if (role !== "admin" && role !== "technician") {
      return NextResponse.json(
        { error: "Forbidden: admin only" },
        { status: 403 },
      );
    }

    // Insert equipment
    const { data: created, error: insertErr } = await supabaseAdmin
      .from("equipment")
      .insert([
        {
          name: parsed.name,
          description: parsed.description || "",
          quantity: parsed.quantity,
          location: parsed.location || null,
          tags: parsed.tags || [],
          photo_path: parsed.photo_path || null,
          created_by: userId,
        },
      ])
      .select()
      .single();

    if (insertErr)
      return NextResponse.json({ error: insertErr.message }, { status: 500 });

    return NextResponse.json(created, { status: 201 });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || String(err) },
      { status: 400 },
    );
  }
}
