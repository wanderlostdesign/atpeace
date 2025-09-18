'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Heart, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function NewArrangementPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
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
    familyContactEmail: '',
    // Enhanced data collection
    deceasedAddress: '',
    deceasedOccupation: '',
    deceasedMaritalStatus: '',
    spouseName: '',
    childrenNames: '',
    parentsNames: '',
    siblingsNames: '',
    religion: '',
    militaryService: '',
    hobbies: '',
    achievements: '',
    // Service preferences
    preferredMusic: '',
    preferredFlowers: '',
    pallbearers: '',
    officiant: '',
    // Venue and logistics
    venueType: 'FUNERAL_HOME',
    receptionVenue: '',
    receptionTime: '',
    cateringNeeded: false,
    transportationNeeded: false,
    // Documentation
    deathCertificate: '',
    obituaryText: '',
    photoGallery: '',
    // Financial
    insurancePolicy: '',
    paymentMethod: 'FULL_PAYMENT',
    installmentPlan: false
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/arrangements', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          serviceType: formData.serviceType,
          details: {
            deceasedName: formData.deceasedName,
            dateOfBirth: formData.dateOfBirth,
            dateOfDeath: formData.dateOfDeath,
            serviceDate: formData.serviceDate,
            serviceTime: formData.serviceTime,
            location: formData.location,
            specialRequests: formData.specialRequests,
            familyContact: {
              name: formData.familyContactName,
              phone: formData.familyContactPhone,
              email: formData.familyContactEmail
            }
          }
        }),
      })

      if (response.ok) {
        const arrangement = await response.json()
        toast.success('Arrangement created successfully!')
        router.push(`/customer/arrangements/${arrangement.id}`)
      } else {
        const error = await response.json()
        toast.error(error.message || 'Failed to create arrangement')
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link href="/customer">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">New Arrangement</h1>
          <p className="text-gray-600">Create a new funeral arrangement</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Service Type */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Heart className="h-5 w-5 mr-2" />
              Service Type
            </CardTitle>
            <CardDescription>
              Select the type of service you would like to arrange
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="serviceType">Service Type</Label>
                <select
                  id="serviceType"
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="TRADITIONAL_FUNERAL">Traditional Funeral</option>
                  <option value="MEMORIAL_SERVICE">Memorial Service</option>
                  <option value="CREMATION">Cremation</option>
                  <option value="GRAVESIDE_SERVICE">Graveside Service</option>
                  <option value="CELEBRATION_OF_LIFE">Celebration of Life</option>
                  <option value="PRIVATE_VIEWING">Private Viewing</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Deceased Information */}
        <Card>
          <CardHeader>
            <CardTitle>Deceased Information</CardTitle>
            <CardDescription>
              Please provide information about your loved one
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="deceasedName">Full Name *</Label>
                <Input
                  id="deceasedName"
                  name="deceasedName"
                  value={formData.deceasedName}
                  onChange={handleChange}
                  required
                />
              </div>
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
          </CardContent>
        </Card>

        {/* Service Details */}
        <Card>
          <CardHeader>
            <CardTitle>Service Details</CardTitle>
            <CardDescription>
              Information about the service arrangements
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="serviceDate">Service Date</Label>
                <Input
                  id="serviceDate"
                  name="serviceDate"
                  type="date"
                  value={formData.serviceDate}
                  onChange={handleChange}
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
              <div className="md:col-span-2">
                <Label htmlFor="location">Service Location</Label>
                <Input
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g., AtPeace Funeral Home Chapel"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="specialRequests">Special Requests</Label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-vertical"
                  placeholder="Any special requests or preferences..."
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Family Contact */}
        <Card>
          <CardHeader>
            <CardTitle>Family Contact Information</CardTitle>
            <CardDescription>
              Primary contact person for this arrangement
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="familyContactName">Contact Name *</Label>
                <Input
                  id="familyContactName"
                  name="familyContactName"
                  value={formData.familyContactName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <Label htmlFor="familyContactPhone">Phone Number *</Label>
                <Input
                  id="familyContactPhone"
                  name="familyContactPhone"
                  type="tel"
                  value={formData.familyContactPhone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="familyContactEmail">Email Address</Label>
                <Input
                  id="familyContactEmail"
                  name="familyContactEmail"
                  type="email"
                  value={formData.familyContactEmail}
                  onChange={handleChange}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Submit */}
        <div className="flex justify-end space-x-4">
          <Link href="/customer">
            <Button variant="outline">Cancel</Button>
          </Link>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Creating...' : 'Create Arrangement'}
          </Button>
        </div>
      </form>
    </div>
  )
}
