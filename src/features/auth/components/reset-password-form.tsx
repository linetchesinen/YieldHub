import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Link, useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { Loader2 } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { resetPasswordSchema, type resetPasswordValues} from "@/schemas/authSchemas"
import { resetPassword, signupUser } from "../services/AuthApi"
import { useState } from "react"

export function ResetPasswordForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<resetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema)
  })
   const navigate = useNavigate()
    const [isLoading, setIsLoading] = useState(false) 

 const onValid = async (data: resetPasswordValues) => {
  console.log("Valid reset Password:", data);
 

  try {
    setIsLoading(true);

    const res = await resetPassword(data);
    alert(res.message)
    // console.log("resetPasword success:", res);
    // toast.success("Account created successfully!");
    navigate("/auth/login");

  } catch (error) {
    console.error("reset:", error);

    // Handle API errors clearly
    if (error.response?.data?.message) {
      // toast.error(error.response.data.message);
    } else {
      // toast.error("Something went wrong, please try again.");
    }

  } finally {
    setIsLoading(false);
  }
};


  const onInvalid = (errors: any) => {
    console.log("Reset Password error:", errors)
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardDescription>
            Enter your new password
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onValid, onInvalid)}>
            <FieldGroup>
            
              {/* Password + Confirm Password */}
              
                <Field>
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <Input
                    id="password"
                    type="password"
                    {...register("password")}
                    required
                  />
                  {errors.password && (
                    <p className="text-sm text-red-500">
                      {errors.password.message}
                    </p>
                  )}
                </Field>

                <Field>
                  <FieldLabel htmlFor="confirmPassword">
                    Confirm Password
                  </FieldLabel>
                  <Input
                    id="confirmPassword"
                    type="password"
                    {...register("confirmPassword")}
                    required
                  />
                  {errors.confirmPassword && (
                    <p className="text-sm text-red-500">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </Field>
                <Field>
                    <Button type="submit">
                      {isLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                     
                    ) : (
                      "Reset Password"
                    )}
                    </Button>
                </Field>

              </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
