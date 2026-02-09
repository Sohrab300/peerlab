// app/reserve/page.tsx (server component)
import { createReservationSchema } from "@/lib/schemas";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const metadata = { title: "Reserve equipment" };

// Define server action
export async function createReservationAction(formData: FormData) {
  "use server";
  const payload = {
    equipment_id: formData.get("equipment_id") as string,
    user_id: formData.get("user_id") as string,
    start: formData.get("start") as string,
    end: formData.get("end") as string,
    qty: Number(formData.get("qty") ?? 1),
    notes: formData.get("notes") as string | null,
  };

  const parsed = createReservationSchema.parse(payload);

  const { data, error } = await supabaseAdmin.rpc("create_reservation", {
    p_equipment_id: parsed.equipment_id,
    p_user_id: parsed.user_id,
    p_start: new Date(parsed.start).toISOString(),
    p_end: new Date(parsed.end).toISOString(),
    p_qty: parsed.qty,
    p_notes: parsed.notes ?? null,
  });

  if (error) {
    throw new Error(error.message);
  }
  return data;
}

export default function Page() {
  return (
    <form action={createReservationAction}>
      <input name="equipment_id" type="text" placeholder="equipment id" />
      <input name="user_id" type="text" placeholder="user id" />
      <input name="start" type="datetime-local" />
      <input name="end" type="datetime-local" />
      <input name="qty" type="number" defaultValue={1} />
      <textarea name="notes" />
      <button type="submit">Reserve</button>
    </form>
  );
}
