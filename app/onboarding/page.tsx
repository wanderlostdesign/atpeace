'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { CheckCircle, Building, Users, Settings, CreditCard } from 'lucide-react'
import toast from 'react-hot-toast'

const steps = [
  { id: 1, title: 'Business Information', icon: Building },
  { id: 2, title: 'Staff Setup', icon: Users },
  { id: 3, title: 'Services & Pricing', icon: Settings },
  { id: 4, title: 'Payment Setup', icon: CreditCard },
  { id: 5, title: 'Complete', icon: CheckCircle }
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    // Step 1: Business Information
    businessName: '',
    businessType: 'FUNERAL_HOME',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    email: '',
    website: '',
    licenseNumber: '',
    
    // Step 2: Staff Setup
    staffMembers: [
      { name: '', email: '', role: 'STAFF', phone: '' }
    ],
    
    // Step 3: Services & Pricing
    services: [
      { name: 'Traditional Funeral Service', price: 5000, category: 'SERVICE' },
      { name: 'Cremation Service', price: 2500, category: 'SERVICE' },
      { name: 'Memorial Service', price: 2000, category: 'SERVICE' }
    ],
    
    // Step 4: Payment Setup
    stripePublishableKey: '',
    stripeSecretKey: '',
    bankAccount: '',
    taxId: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleStaffChange = (index: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      staffMembers: prev.staffMembers.map((staff, i) => 
        i === index ? { ...staff, [field]: value } : staff
      )
    }))
  }

  const addStaffMember = () => {
    setFormData(prev => ({
      ...prev,
      staffMembers: [...prev.staffMembers, { name: '', email: '', role: 'STAFF', phone: '' }]
    }))
  }

  const removeStaffMember = (index: number) => {
    setFormData(prev => ({
      ...prev,
      staffMembers: prev.staffMembers.filter((_, i) => i !== index)
    }))
  }

  const handleServiceChange = (index: number, field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.map((service, i) => 
        i === index ? { ...service, [field]: value } : service
      )
    }))
  }

  const addService = () => {
    setFormData(prev => ({
      ...prev,
      services: [...prev.services, { name: '', price: 0, category: 'SERVICE' }]
    }))
  }

  const removeService = (index: number) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index)
    }))
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/onboarding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast.success('Onboarding completed successfully!')
        router.push('/admin')
      } else {
        const error = await response.json()
        toast.error(error.message || 'Failed to complete onboarding')
      }
    } catch (error) {
      console.error('Onboarding error:', error)
      toast.error('An error occurred during onboarding')
    } finally {
      setIsLoading(false)
    }
  }

  const progress = (currentStep / steps.length) * 100

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome to AtPeace
          </h1>
          <p className="text-lg text-gray-600">
            Let's get your funeral home set up in just a few steps
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <Progress value={progress} className="h-2 mb-4" />
          <div className="flex justify-between">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <div key={step.id} className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    currentStep >= step.id 
                      ? 'bg-primary-600 text-white' 
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-sm mt-2 ${
                    currentStep >= step.id ? 'text-primary-600' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Step Content */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {React.createElement(steps[currentStep - 1].icon, { className: "w-6 h-6" })}
              {steps[currentStep - 1].title}
            </CardTitle>
            <CardDescription>
              {currentStep === 1 && "Tell us about your funeral home business"}
              {currentStep === 2 && "Add your staff members and their roles"}
              {currentStep === 3 && "Configure your services and pricing"}
              {currentStep === 4 && "Set up payment processing"}
              {currentStep === 5 && "Review and complete your setup"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Step 1: Business Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="businessName">Business Name *</Label>
                    <Input
                      id="businessName"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleChange}
                      placeholder="AtPeace Funeral Home"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="businessType">Business Type *</Label>
                    <select
                      id="businessType"
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="FUNERAL_HOME">Funeral Home</option>
                      <option value="CREMATORY">Crematory</option>
                      <option value="CEMETERY">Cemetery</option>
                      <option value="MEMORIAL_PARK">Memorial Park</option>
                    </select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="address">Address *</Label>
                  <Input
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="123 Main Street"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Anytown"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State *</Label>
                    <Input
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      placeholder="CA"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="zipCode">ZIP Code *</Label>
                    <Input
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      placeholder="12345"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 123-4567"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="info@atpeace.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      placeholder="https://www.atpeace.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="licenseNumber">License Number *</Label>
                    <Input
                      id="licenseNumber"
                      name="licenseNumber"
                      value={formData.licenseNumber}
                      onChange={handleChange}
                      placeholder="FH-12345"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Staff Setup */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Staff Members</h3>
                  <Button onClick={addStaffMember} variant="outline">
                    Add Staff Member
                  </Button>
                </div>

                {formData.staffMembers.map((staff, index) => (
                  <Card key={index}>
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor={`staff-name-${index}`}>Name *</Label>
                          <Input
                            id={`staff-name-${index}`}
                            value={staff.name}
                            onChange={(e) => handleStaffChange(index, 'name', e.target.value)}
                            placeholder="John Doe"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor={`staff-email-${index}`}>Email *</Label>
                          <Input
                            id={`staff-email-${index}`}
                            type="email"
                            value={staff.email}
                            onChange={(e) => handleStaffChange(index, 'email', e.target.value)}
                            placeholder="john@atpeace.com"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor={`staff-phone-${index}`}>Phone</Label>
                          <Input
                            id={`staff-phone-${index}`}
                            value={staff.phone}
                            onChange={(e) => handleStaffChange(index, 'phone', e.target.value)}
                            placeholder="(555) 123-4567"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`staff-role-${index}`}>Role *</Label>
                          <select
                            id={`staff-role-${index}`}
                            value={staff.role}
                            onChange={(e) => handleStaffChange(index, 'role', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          >
                            <option value="STAFF">Staff</option>
                            <option value="ADMIN">Administrator</option>
                            <option value="MANAGER">Manager</option>
                          </select>
                        </div>
                      </div>
                      {formData.staffMembers.length > 1 && (
                        <Button
                          onClick={() => removeStaffMember(index)}
                          variant="destructive"
                          size="sm"
                          className="mt-4"
                        >
                          Remove Staff Member
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Step 3: Services & Pricing */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Services & Pricing</h3>
                  <Button onClick={addService} variant="outline">
                    Add Service
                  </Button>
                </div>

                {formData.services.map((service, index) => (
                  <Card key={index}>
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor={`service-name-${index}`}>Service Name *</Label>
                          <Input
                            id={`service-name-${index}`}
                            value={service.name}
                            onChange={(e) => handleServiceChange(index, 'name', e.target.value)}
                            placeholder="Traditional Funeral Service"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor={`service-price-${index}`}>Price *</Label>
                          <Input
                            id={`service-price-${index}`}
                            type="number"
                            value={service.price}
                            onChange={(e) => handleServiceChange(index, 'price', parseFloat(e.target.value))}
                            placeholder="5000"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor={`service-category-${index}`}>Category *</Label>
                          <select
                            id={`service-category-${index}`}
                            value={service.category}
                            onChange={(e) => handleServiceChange(index, 'category', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          >
                            <option value="SERVICE">Service</option>
                            <option value="PRODUCT">Product</option>
                            <option value="ADDON">Add-on</option>
                          </select>
                        </div>
                      </div>
                      {formData.services.length > 1 && (
                        <Button
                          onClick={() => removeService(index)}
                          variant="destructive"
                          size="sm"
                          className="mt-4"
                        >
                          Remove Service
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Step 4: Payment Setup */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-800 mb-2">Payment Setup</h4>
                  <p className="text-yellow-700 text-sm">
                    You'll need Stripe account credentials to process payments. 
                    You can set these up later in your admin settings.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="stripePublishableKey">Stripe Publishable Key</Label>
                    <Input
                      id="stripePublishableKey"
                      name="stripePublishableKey"
                      value={formData.stripePublishableKey}
                      onChange={handleChange}
                      placeholder="pk_test_..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="stripeSecretKey">Stripe Secret Key</Label>
                    <Input
                      id="stripeSecretKey"
                      name="stripeSecretKey"
                      type="password"
                      value={formData.stripeSecretKey}
                      onChange={handleChange}
                      placeholder="sk_test_..."
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="bankAccount">Bank Account Number</Label>
                    <Input
                      id="bankAccount"
                      name="bankAccount"
                      value={formData.bankAccount}
                      onChange={handleChange}
                      placeholder="****1234"
                    />
                  </div>
                  <div>
                    <Label htmlFor="taxId">Tax ID (EIN)</Label>
                    <Input
                      id="taxId"
                      name="taxId"
                      value={formData.taxId}
                      onChange={handleChange}
                      placeholder="12-3456789"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Complete */}
            {currentStep === 5 && (
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Setup Complete!
                  </h3>
                  <p className="text-gray-600">
                    Your funeral home has been successfully configured. 
                    You can now start managing arrangements and serving families.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-left">
                  <h4 className="font-semibold mb-2">What's Next?</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Add your inventory items (caskets, urns, flowers)</li>
                    <li>• Connect with suppliers for automated ordering</li>
                    <li>• Customize your branding and settings</li>
                    <li>• Train your staff on the platform</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8">
              <Button
                onClick={prevStep}
                disabled={currentStep === 1}
                variant="outline"
              >
                Previous
              </Button>
              
              {currentStep < steps.length ? (
                <Button onClick={nextStep}>
                  Next Step
                </Button>
              ) : (
                <Button onClick={handleSubmit} disabled={isLoading}>
                  {isLoading ? 'Completing Setup...' : 'Complete Setup'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
