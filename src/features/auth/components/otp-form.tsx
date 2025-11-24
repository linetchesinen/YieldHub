import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { GalleryVerticalEnd } from "lucide-react"
import { useNavigate } from "react-router"


import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"

import { verifyEmail, resendOtp, resetPassword, verifyResetCode } from "../services/AuthApi"
import { getAxiosErrorMessage } from "@/utils/errorHandler"

// ✅ Zod schema for OTP validation
const otpSchema = z.object({
  code: z
    .string()
    .min(6, "OTP must be 6 digits")
    .max(6, "OTP must be 6 digits"),
})

type OtpData = z.infer<typeof otpSchema>

type OTPFormProps = React.ComponentProps<"div"> & {
  mode: "verifyEmail" | "resetPassword"
}

export function OTPForm({ className, mode, ...props }: OTPFormProps) {
  const navigate = useNavigate()
  const [cooldown, setCooldown] = useState(false)
  const {
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<OtpData>({
    resolver: zodResolver(otpSchema),
  })

  // ✅ Handle resend OTP
const handleResend = async () => {
  if (cooldown) return;
  setCooldown(true);
  setTimeout(() => setCooldown(false), 30000);

  try {
    // No need to pass email — server knows it from session!
    const res = await resendOtp({ mode });
    console.log("new otp generated:", res.message);
  } catch (error) {
    const msg = getAxiosErrorMessage(error);
    console.error(msg);
  }
};

  // ✅ Handle OTP verification
  const onSubmit = async (data: OtpData) => {
    try {
      if (mode === "verifyEmail") {
        await verifyEmail(data)
        navigate("/auth/login")
      } else if (mode === "resetPassword") {
        const res = await verifyResetCode(data)
        alert(res.message)
        // toast.success("OTP verified! You can now reset your password.")
        navigate("/auth/reset-password")
      }
    } catch (error) {
      const msg = getAxiosErrorMessage(error)
      alert(msg)
      // toast.error(msg)
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup>
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="flex flex-col items-center gap-2 font-medium">
              <div className="flex size-8 items-center justify-center rounded-md">
                YieldHub
              </div>
            </div>
            <h1 className="text-xl font-bold">Enter verification code</h1>
            <FieldDescription>
              We sent a 6-digit code to your email address.
            </FieldDescription>
          </div>

          <Field>
            <FieldLabel htmlFor="otp" className="sr-only">
              Verification code
            </FieldLabel>

            <InputOTP
              id="code"
              maxLength={6}
              required
              containerClassName="gap-4"
              onChange={(value) => setValue("code", value)}
            >
              <InputOTPGroup className="gap-2.5 *:data-[slot=input-otp-slot]:h-16 *:data-[slot=input-otp-slot]:w-12 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border *:data-[slot=input-otp-slot]:text-xl">
                {[0, 1, 2].map((i) => (
                  <InputOTPSlot key={i} index={i} />
                ))}
              </InputOTPGroup>

              <InputOTPSeparator />

              <InputOTPGroup className="gap-2.5 *:data-[slot=input-otp-slot]:h-16 *:data-[slot=input-otp-slot]:w-12 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border *:data-[slot=input-otp-slot]:text-xl">
                {[3, 4, 5].map((i) => (
                  <InputOTPSlot key={i} index={i} />
                ))}
              </InputOTPGroup>
            </InputOTP>

            {errors.code && (
              <p className="text-red-500 text-sm text-center mt-1">
                {errors.code.message}
              </p>
            )}

            <FieldDescription className="text-center">
              Didn&apos;t receive the code?{" "}
              <button
                type="button"
                onClick={handleResend}
                disabled={cooldown}
                className={cn(
                  "text-blue-600 hover:underline font-medium",
                  cooldown && "opacity-50 cursor-not-allowed"
                )}
              >
                {cooldown ? "Resend in 30s" : "Resend"}
              </button>
            </FieldDescription>
          </Field>

          <Field>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Verifying..." : "Verify"}
            </Button>
          </Field>
        </FieldGroup>
      </form>

      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our{" "}
        <a href="#">Terms of Service</a> and{" "}
        <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  )
}
