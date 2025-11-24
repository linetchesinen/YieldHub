import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { userInfoSchema } from "../schema/onboardingSchema"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function UserInfoForm({ data, updateFields }) {
  const {
    register,
    formState: { errors },
    watch,
  } = useForm({
    resolver: zodResolver(userInfoSchema),
    defaultValues: {
      username: data.username,
      email: data.email,
    },
    mode: "onChange",
  })

  // Sync with parent state
  watch((values) => updateFields(values))

  return (
    <div className="space-y-4">
      <div>
        <Label>Username</Label>
        <Input {...register("username")} />
        {errors.username && (
          <p className="text-red-500 text-sm">{errors.username.message}</p>
        )}
      </div>

      <div>
        <Label>Email</Label>
        <Input {...register("email")} />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>
    </div>
  )
}
