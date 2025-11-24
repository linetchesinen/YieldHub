import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { expertDetailsSchema } from "../schema/onboardingSchema"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function ExpertDetailsForm({ data, updateFields }) {
  const {
    register,
    formState: { errors },
    watch,
  } = useForm({
    resolver: zodResolver(expertDetailsSchema),
    defaultValues: {
      qualifications: data.qualifications,
      specialties: data.specialties,
      bio: data.bio,
    },
    mode: "onChange",
  })

  watch((values) => updateFields(values))

  return (
    <div className="space-y-6">
      {/* Qualifications */}
      <div className="space-y-1">
        <Label className="text-foreground font-medium">Qualifications</Label>
        <Input
          {...register("qualifications")}
          className="bg-card text-foreground border border-border placeholder:text-text-secondary focus:ring-2 focus:ring-primary rounded-md transition"
        />
        {errors.qualifications && (
          <p className="text-red-500 text-sm">{errors.qualifications.message}</p>
        )}
      </div>

      {/* Specialties */}
      <div className="space-y-1">
        <Label className="text-foreground font-medium">Specialties</Label>
        <Input
          {...register("specialties")}
          className="bg-card text-foreground border border-border placeholder:text-text-secondary focus:ring-2 focus:ring-primary rounded-md transition"
        />
        {errors.specialties && (
          <p className="text-red-500 text-sm">{errors.specialties.message}</p>
        )}
      </div>

      {/* Short Bio */}
      <div className="space-y-1">
        <Label className="text-foreground font-medium">Short Bio (Optional)</Label>
        <Input
          {...register("bio")}
          className="bg-card text-foreground border border-border placeholder:text-text-secondary focus:ring-2 focus:ring-primary rounded-md transition"
        />
        {errors.bio && (
          <p className="text-red-500 text-sm">{errors.bio.message}</p>
        )}
      </div>
    </div>
  )
}
