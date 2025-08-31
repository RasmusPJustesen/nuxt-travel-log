import { z } from "zod"

export const NameSchema = z.string().min(1, "Name is required").max(100, "Name must be at most 100 characters")
export const DescriptionSchema = z.string().max(1000, "Description must be at most 1000 characters").or(z.null())
export const LatSchema = z.number().min(-90, "Latitude must be at least -90").max(90, "Latitude must be at most 90")
export const LongSchema = z.number().min(-180, "Longitude must be at least -180").max(180, "Longitude must be at most 180")
