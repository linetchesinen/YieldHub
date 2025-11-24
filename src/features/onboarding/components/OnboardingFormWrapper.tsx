import type { ReactNode } from "react"

type FormWrapperProps = {
  title: string
  children: ReactNode
}

function OnboardingFormWrapper({ title, children }: FormWrapperProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <div className="w-full border border-border rounded-2xl p-8 shadow-md">
        <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
          {title}
        </h2>
        <div className="space-y-6">
          {children}
        </div>
      </div>
    </div>
  )
}

export default OnboardingFormWrapper
