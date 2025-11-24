import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import logo  from "@/assets/logo.svg"
const BrandIco = () => {
  return (
    <div className='flex w-full max-w-sm flex-col gap-6'>
        <Link to="/"
       className='flex gap-1 items-center'>
        <ArrowLeft className='w-5 h-5 text-primary' />
        Back to Home
       </Link>
        <a href="#" className="flex items-center gap-2 self-center font-medium">
          <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            <img src={logo} alt="" />
          </div>
          YieldHub
        </a>
    </div>
  )
}

export default BrandIco