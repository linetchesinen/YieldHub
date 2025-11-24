
import { ForgotPsdForm } from "../components/forgot-password-form"
import BrandIco from "@/components/common/BrandIco";

export default function ForgotPsdPage() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <BrandIco/>
        <ForgotPsdForm/>
      </div>
    </div>
  )
}
