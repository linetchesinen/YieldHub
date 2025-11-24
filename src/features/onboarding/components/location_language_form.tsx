import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { locationLanguageSchema } from "../schema/onboardingSchema"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LocationLanguageForm({ data, updateFields }) {
  const {
    register,
    formState: { errors },
    watch,
  } = useForm({
    resolver: zodResolver(locationLanguageSchema),
    defaultValues: {
      country: data.country,
      region: data.region,
      languages: data.languages,
    },
    mode: "onChange",
  })

  watch((values) => updateFields(values))

  return (
    <div className="space-y-6 w-full max-w-md">
      <div className="flex flex-col">
        <Label className="text-foreground font-medium text-sm mb-1">Country</Label>
        <Input
          {...register("country")}
          className="bg-card border border-border focus:ring-2 focus:ring-primary text-foreground rounded-md p-2"
        />
        {errors.country && (
          <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>
        )}
      </div>

      <div className="flex flex-col">
        <Label className="text-foreground font-medium text-sm mb-1">Region</Label>
        <Input
          {...register("region")}
          className="bg-card border border-border focus:ring-2 focus:ring-primary text-foreground rounded-md p-2"
        />
        {errors.region && (
          <p className="text-red-500 text-xs mt-1">{errors.region.message}</p>
        )}
      </div>

      <div className="flex flex-col">
        <Label className="text-foreground font-medium text-sm mb-1">Languages (comma separated)</Label>
        <Input
          {...register("languages")}
          className="bg-card border border-border focus:ring-2 focus:ring-primary text-foreground rounded-md p-2"
        />
        {errors.languages && (
          <p className="text-red-500 text-xs mt-1">{errors.languages.message}</p>
        )}
      </div>
    </div>
  )
}
