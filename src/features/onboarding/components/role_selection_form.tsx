import { Controller, useForm } from "react-hook-form"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { roleSelectionSchema } from "../schema/onboardingSchema"
import { zodResolver } from "@hookform/resolvers/zod"

type RoleSelectionFormProps = {
  data: { role: string }
  updateFields: (fields: Partial<{ role: string }>) => void
}

export default function RoleSelectionForm({ data, updateFields }: RoleSelectionFormProps) {
  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(roleSelectionSchema),
    defaultValues: { role: data.role || "" },
  })

  return (
    <div className="space-y-6">
      <Label className="text-foreground font-medium text-lg">Select your role</Label>

      <Controller
        name="role"
        control={control}
        render={({ field }) => (
          <RadioGroup
            value={field.value}
            onValueChange={(val) => {
              field.onChange(val)
              updateFields({ role: val })
            }}
            className="flex flex-col md:flex-row gap-6"
          >
            {/* Farmer */}
            <div className="flex items-center rounded-lg border border-border bg-card p-3 transition-colors duration-200 hover:bg-primary/10">
              <RadioGroupItem
                value="farmer"
                id="role-farmer"
                className="w-5 h-5 border border-border rounded-full focus:ring-2 focus:ring-primary transition"
              />
              <label htmlFor="role-farmer" className="ml-3 text-foreground font-medium cursor-pointer">
                Farmer
              </label>
            </div>

            {/* Expert */}
            <div className="flex items-center rounded-lg border border-border bg-card p-3 transition-colors duration-200 hover:bg-primary/10">
              <RadioGroupItem
                value="expert"
                id="role-expert"
                className="w-5 h-5 border border-border rounded-full focus:ring-2 focus:ring-primary transition"
              />
              <label htmlFor="role-expert" className="ml-3 text-foreground font-medium cursor-pointer">
                Expert
              </label>
            </div>
          </RadioGroup>
        )}
      />

      {errors.role && <p className="text-red-500 text-sm">{errors.role.message}</p>}
    </div>
  )
}
