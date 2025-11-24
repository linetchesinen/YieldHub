import { z } from "zod";

// Step 1 - Role
export const roleSelectionSchema = z.object({
  role: z.enum(["farmer", "expert"], "Please select a role"),
});

// Step 2 - Location & Languages
export const locationLanguageSchema = z.object({
  country: z.string().min(1, "Country is required"),
  region: z.string().min(1, "Region is required"),
  languages: z.string().min(1, "Please enter at least one language"),
});

// Step 3 - Farmer Details
export const farmerDetailsSchema = z.object({
  farmType: z.string().min(1, "Farm type is required"),
  crops: z.string().min(1, "Please enter crops/livestock"),
});

// Step 3 - Expert Details
export const expertDetailsSchema = z.object({
  qualifications: z.string().min(1, "Qualifications required"),
  specialties: z.string().min(1, "Specialties required"),
  bio: z.string().max(200, "Bio must be under 200 characters").optional(),
});

// Combined for type inference
export const onboardingSchema = roleSelectionSchema
  .merge(locationLanguageSchema)
  .merge(farmerDetailsSchema.optional())
  .merge(expertDetailsSchema.optional());

export type FormData = z.infer<typeof onboardingSchema>;
