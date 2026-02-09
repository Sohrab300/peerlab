import { z } from "zod";

export const createReservationSchema = z.object({
  equipment_id: z.string().uuid(),
  user_id: z.string().uuid(), // server should verify this against auth session if needed
  start: z
    .string()
    .refine((s) => !Number.isNaN(Date.parse(s)), { message: "invalid start" }),
  end: z
    .string()
    .refine((s) => !Number.isNaN(Date.parse(s)), { message: "invalid end" }),
  qty: z.number().int().positive().default(1),
  notes: z.string().max(500).optional(),
});

export const approveReservationSchema = z.object({
  reservation_id: z.string().uuid(),
  approve: z.boolean(),
  admin_notes: z.string().max(500).optional(),
});

export const checkoutSchema = z.object({
  reservation_id: z.string().uuid(),
  user_id: z.string().uuid(),
  qty: z.number().int().positive().default(1),
});
