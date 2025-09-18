'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Heart, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function ArrangementWizardPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    serviceType: 'TRADITIONAL_FUNERAL',
    deceasedName: '',
    dateOfBirth: '',
    dateOfDeath: '',
    serviceDate: '',
    serviceTime: '',
    location: '',
    specialRequests: '',
    familyContactName: '',
    familyContactPhone: '',
    familyContactEmail: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // For now, just show success message
      toast.success('Arrangement request submitted successfully! We will contact you soon.')
      
      // Reset form
      setFormData({
        serviceType: 'TRADITIONAL_FUNERAL',
        deceasedName: '',
        dateOfBirth: '',
        dateOfDeath: '',
        serviceDate: '',
        serviceTime: '',
        location: '',
        specialRequests: '',
        familyContactName: '',
        familyContactPhone: '',
        familyContactEmail: ''
      })
      setCurrentStep(1)
      
    } catch (error) {
      toast.error('Failed to submit arrangement request')
    } finally {
      setIsLoading(false)
    }
  }

  const steps = [
    { number: 1, title: 'Service Type', description: 'Choose the type of service' },
    { number: 2, title: 'Deceased Information', description: 'Provide basic information' },
    { number: 3, title: 'Service Details', description: 'Schedule and location' },
    { number: 4, title: 'Contact Information', description: 'Family contact details' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Heart className="h-8 w-8 text-primary-600 mr-2" />
              <span className="text-2xl font-bold text-primary-900">AtPeace</span>
            </div>
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step.number 
                    ? 'bg-primary-600 border-primary-600 text-white' 
                    : 'border-gray-300 text-gray-500'
                }`}>
                  {currentStep > step.number ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <span className="text-sm font-medium">{step.number}</span>
                  )}
                </div>
                <div className="ml-3 hidden sm:block">
                  <p className={`text-sm font-medium ${
                    currentStep >= step.number ? 'text-primary-600' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-gray-500">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`hidden sm:block w-16 h-0.5 mx-4 ${
                    currentStep > step.number ? 'bg-primary-600' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Heart className="h-6 w-6 text-primary-600 mr-2" />
              Funeral Arrangement Wizard
            </CardTitle>
            <CardDescription>
              Step {currentStep} of 4: {steps[currentStep - 1].title}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
              {/* Step 1: Service Type */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold">Choose Service Type</h3>
                  <div className="grid gap-4">
                    <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="serviceType"
                        value="TRADITIONAL_FUNERAL"
                        checked={formData.serviceType === 'TRADITIONAL_FUNERAL'}
                        onChange={handleChange}
                        className="text-primary-600"
                      />
                      <div>
                        <div className="font-medium">Traditional Funeral</div>
                        <div className="text-sm text-gray-500">Complete funeral service with viewing and ceremony</div>
                      </div>
                    </label>
                    <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="serviceType"
                        value="MEMORIAL_SERVICE"
                        checked={formData.serviceType === 'MEMORIAL_SERVICE'}
                        onChange={handleChange}
                        className="text-primary-600"
                      />
                      <div>
                        <div className="font-medium">Memorial Service</div>
                        <div className="text-sm text-gray-500">Service without the body present</div>
                      </div>
                    </label>
                    <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="serviceType"
                        value="CREMATION"
                        checked={formData.serviceType === 'CREMATION'}
                        onChange={handleChange}
                        className="text-primary-600"
                      />
                      <div>
                        <div className="font-medium">Cremation</div>
                        <div className="text-sm text-gray-500">Cremation with optional memorial service</div>
                      </div>
                    </label>
                    <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="serviceType"
                        value="CELEBRATION_OF_LIFE"
                        checked={formData.serviceType === 'CELEBRATION_OF_LIFE'}
                        onChange={handleChange}
                        className="text-primary-600"
                      />
                      <div>
                        <div className="font-medium">Celebration of Life</div>
                        <div className="text-sm text-gray-500">Uplifting celebration of the person's life</div>
                      </div>
                    </label>
                  </div>
                </div>
              )}

              {/* Step 2: Deceased Information */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold">Deceased Information</h3>
                  <div className="grid gap-4">
                    <div>
                      <Label htmlFor="deceasedName">Full Name *</Label>
                      <Input
                        id="deceasedName"
                        name="deceasedName"
                        value={formData.deceasedName}
                        onChange={handleChange}
                        required
                        placeholder="Enter full name"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="dateOfBirth">Date of Birth</Label>
                        <Input
                          id="dateOfBirth"
                          name="dateOfBirth"
                          type="date"
                          value={formData.dateOfBirth}
                          onChange={handleChange}
                        />
                      </div>
                      <div>
                        <Label htmlFor="dateOfDeath">Date of Death *</Label>
                        <Input
                          id="dateOfDeath"
                          name="dateOfDeath"
                          type="date"
                          value={formData.dateOfDeath}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Service Details */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold">Service Details</h3>
                  <div className="grid gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="serviceDate">Service Date *</Label>
                        <Input
                          id="serviceDate"
                          name="serviceDate"
                          type="date"
                          value={formData.serviceDate}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="serviceTime">Service Time</Label>
                        <Input
                          id="serviceTime"
                          name="serviceTime"
                          type="time"
                          value={formData.serviceTime}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="location">Service Location</Label>
                      <Input
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Church, funeral home, or other location"
                      />
                    </div>
                    <div>
                      <Label htmlFor="specialRequests">Special Requests</Label>
                      <textarea
                        id="specialRequests"
                        name="specialRequests"
                        value={formData.specialRequests}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Any special requests or preferences..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Contact Information */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold">Family Contact Information</h3>
                  <div className="grid gap-4">
                    <div>
                      <Label htmlFor="familyContactName">Contact Person Name *</Label>
                      <Input
                        id="familyContactName"
                        name="familyContactName"
                        value={formData.familyContactName}
                        onChange={handleChange}
                        required
                        placeholder="Primary family contact"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="familyContactPhone">Phone Number *</Label>
                        <Input
                          id="familyContactPhone"
                          name="familyContactPhone"
                          type="tel"
                          value={formData.familyContactPhone}
                          onChange={handleChange}
                          required
                          placeholder="(555) 123-4567"
                        />
                      </div>
                      <div>
                        <Label htmlFor="familyContactEmail">Email Address</Label>
                        <Input
                          id="familyContactEmail"
                          name="familyContactEmail"
                          type="email"
                          value={formData.familyContactEmail}
                          onChange={handleChange}
                          placeholder="email@example.com"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>

                {currentStep < 4 ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    disabled={
                      (currentStep === 1 && !formData.serviceType) ||
                      (currentStep === 2 && (!formData.deceasedName || !formData.dateOfDeath)) ||
                      (currentStep === 3 && !formData.serviceDate)
                    }
                  >
                    Next
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={isLoading || !formData.familyContactName || !formData.familyContactPhone}
                  >
                    {isLoading ? 'Submitting...' : 'Submit Arrangement Request'}
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}





