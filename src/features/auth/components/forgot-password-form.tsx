import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {useForm} from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldGroup,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { forgotPsdSchema, type forgotPsdValues } from "@/schemas/authSchemas"
import { useNavigate } from "react-router"
import { forgotPassword } from "../services/AuthApi"
import { useState } from "react"


export function ForgotPsdForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
 const navigate = useNavigate()
 const [isLoading, setIsLoading] = useState(false) 

  const { register, handleSubmit, formState: { errors } } = useForm<forgotPsdValues>({
          resolver: zodResolver(forgotPsdSchema),
        })
        

 const onValid = async (data: forgotPsdValues) => {
  try {
    setIsLoading(true);
    const res = await forgotPassword(data);
    alert(res.message)
    // toast.success("Account created successfully!");
    navigate("/auth/otp/resetPassword");

  } catch (error) {
    console.error("change passed failed:", error);

  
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
   console.log("Errors:", errors)
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardDescription>
            Enter your email to reset the password
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onValid,onInvalid)}>
            <FieldGroup>
              <Field>
                <Input
                  id="email"
                  {...register("email")}
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </Field>
             
              <Field>

                <Button type="submit">
                  {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        resetting ...
                      </>
                    ) : (
                      "Reset"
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
