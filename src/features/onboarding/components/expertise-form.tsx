import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { expertiseSchema } from "../schema/onboardingSchema"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function ExpertiseForm({ data, updateFields }) {
  const {
    register,
    formState: { errors },
    watch,
  } = useForm({
    resolver: zodResolver(expertiseSchema),
    defaultValues: {
      farmType: data.farmType,
      expertise: data.expertise,
    },
    mode: "onChange",
  })

  watch(values => updateFields(values))

  return (
    <div className="space-y-6 w-full max-w-md">
      <div className="flex flex-col">
        <Label className="text-foreground font-medium text-sm mb-1">Farm Type</Label>
        <Input
          {...register("farmType")}
          className="bg-card border border-border focus:ring-2 focus:ring-primary text-foreground rounded-md p-2"
        />
        {errors.farmType && (
          <p className="text-red-500 text-xs mt-1">{errors.farmType.message}</p>
        )}
      </div>

      <div className="flex flex-col">
        <Label className="text-foreground font-medium text-sm mb-1">Expertise</Label>
        <Input
          {...register("expertise")}
          className="bg-card border border-border focus:ring-2 focus:ring-primary text-foreground rounded-md p-2"
        />
        {errors.expertise && (
          <p className="text-red-500 text-xs mt-1">{errors.expertise.message}</p>
        )}
      </div>
    </div>
  )
}
