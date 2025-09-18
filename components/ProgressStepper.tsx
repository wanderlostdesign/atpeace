'use client'

import { cn } from '@/components/ui/utils'
import { CheckCircle } from 'lucide-react'

interface Step {
  title: string
  subtitle: string
}

interface ProgressStepperProps {
  steps: Step[]
  currentStep: number
  className?: string
}

export function ProgressStepper({ steps, currentStep, className }: ProgressStepperProps) {
  return (
    <div className={cn("w-full", className)}>
      <div className="relative flex items-start justify-between">
        {/* Background connecting line */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-300"></div>
        
        {steps.map((step, index) => (
          <div key={index} className="relative flex flex-col items-center flex-1">
            {/* Step Circle */}
            <div className={cn(
              "relative z-10 flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors mb-2",
              currentStep > index 
                ? 'bg-green-500 border-green-500 text-white' 
                : currentStep === index
                ? 'bg-white border-blue-600 text-blue-600'
                : 'bg-white border-gray-300 text-gray-400'
            )}>
              {currentStep > index ? (
                <CheckCircle className="h-5 w-5" />
              ) : (
                <span className="text-sm font-medium">{index + 1}</span>
              )}
            </div>
            
            {/* Step Text */}
            <div className="text-center">
              <p className={cn(
                "text-sm font-medium mb-1",
                currentStep >= index ? 'text-gray-900' : 'text-gray-400'
              )}>
                {step.title}
              </p>
              <p className={cn(
                "text-xs",
                currentStep >= index ? 'text-gray-600' : 'text-gray-400'
              )}>
                {step.subtitle}
              </p>
            </div>
            
            {/* Green connecting line for completed steps */}
            {index < steps.length - 1 && currentStep > index && (
              <div className="absolute top-5 left-1/2 w-full h-0.5 bg-green-500 z-5" style={{ width: 'calc(100% - 2.5rem)', left: 'calc(50% + 1.25rem)' }} />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
