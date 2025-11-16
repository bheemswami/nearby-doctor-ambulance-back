import { z } from "zod";

// CREATE schema
export const doctorCreateSchema = z.object({
  id: z.string().optional(),
  uploaded_image: z.string().optional(),
  name: z.string().min(2, "Name is required"),
  description: z.string().optional(),
  location: z.string().optional(),
  latitude: z.preprocess((v) => Number(v), z.number()),
  longitude: z.preprocess((v) => Number(v), z.number()),
  specialization: z.string().optional(),
  experience: z.preprocess((v) => Number(v), z.number().int().optional()),
});

// UPDATE schema (partial)
export const doctorUpdateSchema = doctorCreateSchema.partial();

// PARAM schema (for :id)
export const doctorIdSchema = z.object({
  id: z.string().regex(/^\d+$/, "ID must be a valid number"),
});

export type DoctorCreateInput = z.infer<typeof doctorCreateSchema>;
export type DoctorUpdateInput = z.infer<typeof doctorUpdateSchema>;
export type DoctorIdInput = z.infer<typeof doctorIdSchema>;
