import { ArrowLeft } from 'lucide-react';
import { ResetPasswordForm } from '../components/reset-password-form'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router'
import logo  from "@/assets/logo.svg"
import BrandIco from '@/components/common/BrandIco';


function ResetPsdPage() {
  return (
     <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <BrandIco/>
        < ResetPasswordForm/>
      </div>
    </div>
  )
}

export default ResetPsdPage