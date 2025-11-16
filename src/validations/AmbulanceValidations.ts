import { z } from "zod";

export const ambulanceCreateSchema = z.object({
  id: z.string().optional(),
  uploaded_image: z.string().optional(),
  title: z.string().min(2, "Title is required"),
  description: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
  latitude: z.string().min(-90).max(90),
  longitude: z.string().min(-180).max(180),
  vehicle_number: z.string().optional().nullable(),
  driver_name: z.string().optional().nullable(),
});

// UPDATE schema (partial)
export const ambulanceUpdateSchema = ambulanceCreateSchema.partial();

// PARAM schema (for :id)
export const ambulanceIdSchema = z.object({
  id: z.string().regex(/^\d+$/, "ID must be a valid number"),
});

export type AmbulanceCreateInput = z.infer<typeof ambulanceCreateSchema>;
export type AmbulanceUpdateInput = z.infer<typeof ambulanceUpdateSchema>;
export type AmbulanceIdInput = z.infer<typeof ambulanceIdSchema>;
