import BrandIco from "@/components/common/BrandIco"
import { OTPForm } from "@/features/auth/components/otp-form"
import { useParams } from "react-router"


export default function OTPPage() {
  const { mode } = useParams<{ mode: "verifyEmail" | "resetPassword" }>()
  
  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <BrandIco/>
      <div className="w-full max-w-sm">
        <OTPForm  mode={mode ?? "verifyEmail"} />
      </div>
    </div>
  )
}
